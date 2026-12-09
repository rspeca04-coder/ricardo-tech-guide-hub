import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalLink, LogOut, Plus, Save, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { adminContentQueryOptions, publicContentQueryOptions } from "@/lib/content.queries";
import { deleteDownload, deleteSocial, deleteVideo, saveDownload, saveSocial, saveVideo, updateSettings } from "@/lib/content.functions";
import type { DownloadItem, SiteSettings, SocialLink, Video } from "@/lib/content";
import { meta } from "@/components/site";

export const Route = createFileRoute("/_authenticated/admin")({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminContentQueryOptions),
  head: () => ({ meta: [...meta("Gerenciar site · Ricardo", "Painel para editar telefone, redes sociais, vídeos, ISOs e drivers.").meta, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminPage,
});

const input = "mt-1.5 w-full rounded-xl border bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring";
const primaryButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50";
const secondaryButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground disabled:opacity-50";

type Tab = "settings" | "social" | "videos" | "downloads" | "password";

function AdminPage() {
  const { data } = useSuspenseQuery(adminContentQueryOptions);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("settings");

  async function refresh() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: adminContentQueryOptions.queryKey }),
      queryClient.invalidateQueries({ queryKey: publicContentQueryOptions.queryKey }),
    ]);
  }

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "settings", label: "Telefone" },
    { id: "social", label: "Redes sociais", count: data.socialLinks.length },
    { id: "videos", label: "Vídeos", count: data.videos.length },
    { id: "downloads", label: "ISOs e drivers", count: data.downloads.length },
    { id: "password", label: "Senha" },
  ];

  return (
    <section className="py-10">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">Área restrita</span>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Gerenciar site</h1>
          <p className="mt-2 text-muted-foreground">As alterações salvas aparecem no site público.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/" className={secondaryButton}><ExternalLink className="h-4 w-4" /> Ver site</Link>
          <button onClick={signOut} className={secondaryButton}><LogOut className="h-4 w-4" /> Sair</button>
        </div>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((item) => (
          <button key={item.id} onClick={() => setTab(item.id)} className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold ${tab === item.id ? "bg-primary text-primary-foreground" : "bg-card shadow-soft"}`}>
            {item.label}{item.count !== undefined ? ` (${item.count})` : ""}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "settings" && <SettingsEditor settings={data.settings} refresh={refresh} />}
        {tab === "social" && <SocialManager items={data.socialLinks} refresh={refresh} />}
        {tab === "videos" && <VideoManager items={data.videos} refresh={refresh} />}
        {tab === "downloads" && <DownloadManager items={data.downloads} refresh={refresh} />}
        {tab === "password" && <PasswordEditor />}
      </div>
    </section>
  );
}

function SettingsEditor({ settings, refresh }: { settings: SiteSettings; refresh: () => Promise<void> }) {
  const run = useServerFn(updateSettings);
  const [phoneDisplay, setPhoneDisplay] = useState(settings.phone_display);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsapp_number);
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await run({ data: { phoneDisplay, whatsappNumber } });
      await refresh();
      toast.success("Telefone e WhatsApp atualizados.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl rounded-2xl bg-card p-7 shadow-soft">
      <h2 className="text-xl font-bold">Telefone e WhatsApp</h2>
      <p className="mt-1 text-sm text-muted-foreground">O número do WhatsApp deve incluir código do país e DDD, somente com números.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Telefone exibido
          <input value={phoneDisplay} onChange={(e) => setPhoneDisplay(e.target.value)} className={input} />
        </label>
        <label className="text-sm font-medium">Número do WhatsApp
          <input inputMode="numeric" value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} className={input} />
        </label>
      </div>
      <button onClick={save} disabled={saving} className={`${primaryButton} mt-6`}><Save className="h-4 w-4" />{saving ? "Salvando..." : "Salvar telefone"}</button>
    </div>
  );
}

type SocialForm = { id: string | null; platform: "instagram" | "facebook"; label: string; url: string; sortOrder: number; active: boolean };
const emptySocial: SocialForm = { id: null, platform: "instagram", label: "", url: "", sortOrder: 0, active: true };

function SocialManager({ items, refresh }: { items: SocialLink[]; refresh: () => Promise<void> }) {
  return (
    <div>
      <ManagerHeading title="Redes sociais" text="Edite os dois Instagrams e dois Facebooks ou adicione outros perfis." />
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item) => <SocialEditor key={item.id} item={item} refresh={refresh} />)}
        <SocialEditor key={`new-social-${items.length}`} item={null} refresh={refresh} />
      </div>
    </div>
  );
}

function SocialEditor({ item, refresh }: { item: SocialLink | null; refresh: () => Promise<void> }) {
  const saveFn = useServerFn(saveSocial);
  const deleteFn = useServerFn(deleteSocial);
  const [form, setForm] = useState<SocialForm>(item ? { id: item.id, platform: item.platform === "facebook" ? "facebook" : "instagram", label: item.label, url: item.url, sortOrder: item.sort_order, active: item.active } : emptySocial);
  const [busy, setBusy] = useState(false);
  const update = <K extends keyof SocialForm>(key: K, value: SocialForm[K]) => setForm((old) => ({ ...old, [key]: value }));

  async function save() {
    setBusy(true);
    try {
      const values = { platform: form.platform, label: form.label, url: form.url, sortOrder: form.sortOrder, active: form.active };
      await saveFn(form.id ? { data: { ...values, id: form.id } } : { data: values });
      await refresh();
      toast.success(form.id ? "Rede social atualizada." : "Rede social adicionada.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!form.id || !window.confirm("Remover esta rede social?")) return;
    setBusy(true);
    try {
      await deleteFn({ data: { id: form.id } });
      await refresh();
      toast.success("Rede social removida.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível remover.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl bg-card p-6 shadow-soft">
      <h3 className="font-bold">{form.id ? form.label : "Nova rede social"}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Plataforma
          <select value={form.platform} onChange={(e) => update("platform", e.target.value as SocialForm["platform"])} className={input}>
            <option value="instagram">Instagram</option><option value="facebook">Facebook</option>
          </select>
        </label>
        <label className="text-sm font-medium">Nome exibido
          <input value={form.label} onChange={(e) => update("label", e.target.value)} className={input} placeholder="Instagram 1" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Link do perfil
          <input type="url" value={form.url} onChange={(e) => update("url", e.target.value)} className={input} placeholder="https://instagram.com/seu-perfil" />
        </label>
        <label className="text-sm font-medium">Ordem
          <input type="number" min="0" value={form.sortOrder} onChange={(e) => update("sortOrder", Number(e.target.value))} className={input} />
        </label>
        <label className="flex items-end gap-2 pb-3 text-sm font-medium"><input type="checkbox" checked={form.active} onChange={(e) => update("active", e.target.checked)} className="h-4 w-4" /> Visível no site</label>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={save} disabled={busy} className={primaryButton}>{form.id ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{form.id ? "Salvar" : "Adicionar"}</button>
        {form.id && <button onClick={remove} disabled={busy} className={secondaryButton}><Trash2 className="h-4 w-4" /> Remover</button>}
      </div>
    </div>
  );
}

type VideoForm = { id: string | null; title: string; description: string; youtubeUrl: string; sortOrder: number; active: boolean };
const emptyVideo: VideoForm = { id: null, title: "", description: "", youtubeUrl: "", sortOrder: 0, active: true };

function VideoManager({ items, refresh }: { items: Video[]; refresh: () => Promise<void> }) {
  return (
    <div>
      <ManagerHeading title="Vídeos" text="Adicione links de vídeos do YouTube. Vídeos sem link ficam marcados como em breve." />
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item) => <VideoEditor key={item.id} item={item} refresh={refresh} />)}
        <VideoEditor key={`new-video-${items.length}`} item={null} refresh={refresh} />
      </div>
    </div>
  );
}

function VideoEditor({ item, refresh }: { item: Video | null; refresh: () => Promise<void> }) {
  const saveFn = useServerFn(saveVideo);
  const deleteFn = useServerFn(deleteVideo);
  const [form, setForm] = useState<VideoForm>(item ? { id: item.id, title: item.title, description: item.description, youtubeUrl: item.youtube_url, sortOrder: item.sort_order, active: item.active } : emptyVideo);
  const [busy, setBusy] = useState(false);
  const update = <K extends keyof VideoForm>(key: K, value: VideoForm[K]) => setForm((old) => ({ ...old, [key]: value }));

  async function save() {
    setBusy(true);
    try {
      const values = { title: form.title, description: form.description, youtubeUrl: form.youtubeUrl, sortOrder: form.sortOrder, active: form.active };
      await saveFn(form.id ? { data: { ...values, id: form.id } } : { data: values });
      await refresh();
      toast.success(form.id ? "Vídeo atualizado." : "Vídeo adicionado.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!form.id || !window.confirm("Remover este vídeo?")) return;
    setBusy(true);
    try {
      await deleteFn({ data: { id: form.id } });
      await refresh();
      toast.success("Vídeo removido.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível remover.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl bg-card p-6 shadow-soft">
      <h3 className="font-bold">{form.id ? form.title : "Novo vídeo"}</h3>
      <div className="mt-4 grid gap-4">
        <label className="text-sm font-medium">Título<input value={form.title} onChange={(e) => update("title", e.target.value)} className={input} /></label>
        <label className="text-sm font-medium">Descrição<textarea value={form.description} onChange={(e) => update("description", e.target.value)} className={`${input} min-h-24`} /></label>
        <label className="text-sm font-medium">Link do YouTube<input type="url" value={form.youtubeUrl} onChange={(e) => update("youtubeUrl", e.target.value)} className={input} placeholder="https://www.youtube.com/watch?v=..." /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">Ordem<input type="number" min="0" value={form.sortOrder} onChange={(e) => update("sortOrder", Number(e.target.value))} className={input} /></label>
          <label className="flex items-end gap-2 pb-3 text-sm font-medium"><input type="checkbox" checked={form.active} onChange={(e) => update("active", e.target.checked)} className="h-4 w-4" /> Visível no site</label>
        </div>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={save} disabled={busy} className={primaryButton}>{form.id ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{form.id ? "Salvar" : "Adicionar"}</button>
        {form.id && <button onClick={remove} disabled={busy} className={secondaryButton}><Trash2 className="h-4 w-4" /> Remover</button>}
      </div>
    </div>
  );
}

type DownloadForm = { id: string | null; category: "driver" | "iso"; brand: string; title: string; info: string; description: string; url: string; sortOrder: number; active: boolean };
const emptyDownload: DownloadForm = { id: null, category: "driver", brand: "", title: "", info: "", description: "", url: "", sortOrder: 0, active: true };

function DownloadManager({ items, refresh }: { items: DownloadItem[]; refresh: () => Promise<void> }) {
  return (
    <div>
      <ManagerHeading title="ISOs e drivers" text="Adicione ou edite links oficiais de download. Escolha a categoria para cada item." />
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((item) => <DownloadEditor key={item.id} item={item} refresh={refresh} />)}
        <DownloadEditor key={`new-download-${items.length}`} item={null} refresh={refresh} />
      </div>
    </div>
  );
}

function DownloadEditor({ item, refresh }: { item: DownloadItem | null; refresh: () => Promise<void> }) {
  const saveFn = useServerFn(saveDownload);
  const deleteFn = useServerFn(deleteDownload);
  const [form, setForm] = useState<DownloadForm>(item ? { id: item.id, category: item.category === "iso" ? "iso" : "driver", brand: item.brand, title: item.title, info: item.info, description: item.description, url: item.url, sortOrder: item.sort_order, active: item.active } : emptyDownload);
  const [busy, setBusy] = useState(false);
  const update = <K extends keyof DownloadForm>(key: K, value: DownloadForm[K]) => setForm((old) => ({ ...old, [key]: value }));

  async function save() {
    setBusy(true);
    try {
      const values = { category: form.category, brand: form.brand, title: form.title, info: form.info, description: form.description, url: form.url, sortOrder: form.sortOrder as number, active: form.active };
      await saveFn(form.id ? { data: { ...values, id: form.id } } : { data: values });
      await refresh();
      toast.success(form.id ? "Download atualizado." : "Download adicionado.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível salvar.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!form.id || !window.confirm("Remover este download?")) return;
    setBusy(true);
    try {
      await deleteFn({ data: { id: form.id } });
      await refresh();
      toast.success("Download removido.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível remover.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl bg-card p-6 shadow-soft">
      <h3 className="font-bold">{form.id ? form.title : "Novo download"}</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Categoria<select value={form.category} onChange={(e) => update("category", e.target.value as DownloadForm["category"])} className={input}><option value="driver">Driver</option><option value="iso">ISO / Sistema</option></select></label>
        <label className="text-sm font-medium">Marca ou sistema<input value={form.brand} onChange={(e) => update("brand", e.target.value)} className={input} placeholder="Realtek, Windows..." /></label>
        <label className="text-sm font-medium">Nome<input value={form.title} onChange={(e) => update("title", e.target.value)} className={input} /></label>
        <label className="text-sm font-medium">Informação / tamanho<input value={form.info} onChange={(e) => update("info", e.target.value)} className={input} placeholder="64-bit · ≈ 5 GB" /></label>
        <label className="text-sm font-medium sm:col-span-2">Descrição<textarea value={form.description} onChange={(e) => update("description", e.target.value)} className={`${input} min-h-20`} /></label>
        <label className="text-sm font-medium sm:col-span-2">Link oficial<input type="url" value={form.url} onChange={(e) => update("url", e.target.value)} className={input} placeholder="https://..." /></label>
        <label className="text-sm font-medium">Ordem<input type="number" min="0" value={form.sortOrder} onChange={(e) => update("sortOrder", Number(e.target.value))} className={input} /></label>
        <label className="flex items-end gap-2 pb-3 text-sm font-medium"><input type="checkbox" checked={form.active} onChange={(e) => update("active", e.target.checked)} className="h-4 w-4" /> Visível no site</label>
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={save} disabled={busy} className={primaryButton}>{form.id ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{form.id ? "Salvar" : "Adicionar"}</button>
        {form.id && <button onClick={remove} disabled={busy} className={secondaryButton}><Trash2 className="h-4 w-4" /> Remover</button>}
      </div>
    </div>
  );
}

function ManagerHeading({ title, text }: { title: string; text: string }) {
  return <div className="mb-5"><h2 className="text-2xl font-bold">{title}</h2><p className="mt-1 text-muted-foreground">{text}</p></div>;
}

function PasswordEditor() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    if (password.length < 8) return void toast.error("A senha precisa ter pelo menos 8 caracteres.");
    if (password !== confirm) return void toast.error("As senhas não são iguais.");
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) return void toast.error("Não foi possível trocar a senha. Tente outra senha.");
    setPassword("");
    setConfirm("");
    toast.success("Senha alterada. Use a nova senha no próximo acesso.");
  }

  return (
    <div className="max-w-2xl rounded-2xl bg-card p-7 shadow-soft">
      <h2 className="text-xl font-bold">Trocar senha</h2>
      <p className="mt-1 text-sm text-muted-foreground">Escolha uma nova senha para entrar no painel.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Nova senha
          <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
        </label>
        <label className="text-sm font-medium">Repita a nova senha
          <input type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className={input} />
        </label>
      </div>
      <button onClick={save} disabled={saving} className={`${primaryButton} mt-6`}><Save className="h-4 w-4" />{saving ? "Salvando..." : "Salvar nova senha"}</button>
    </div>
  );
}
