import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { meta } from "@/components/site";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [...meta("Acesso administrativo · Ricardo", "Entre para gerenciar o conteúdo do site Ricardo Técnico de Informática.").meta, { name: "robots", content: "noindex,nofollow" }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast.error("E-mail ou senha incorretos.");
      return;
    }
    await navigate({ to: "/admin" });
  }

  return (
    <section className="mx-auto max-w-md py-16">
      <span className="text-sm font-semibold uppercase tracking-widest text-primary">Área restrita</span>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Painel administrativo</h1>
      <p className="mt-3 text-muted-foreground">Entre com o e-mail e a senha do administrador.</p>
      <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl bg-card p-7 shadow-soft">
        <label className="block text-sm font-medium">E-mail
          <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border bg-background px-4 py-3" />
        </label>
        <label className="block text-sm font-medium">Senha
          <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border bg-background px-4 py-3" />
        </label>
        <button disabled={loading} className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">
          {loading ? "Entrando..." : "Entrar"}
        </button>
        <Link to="/recuperar-senha" className="block text-center text-sm font-medium text-primary">Esqueci minha senha</Link>
      </form>
    </section>
  );
}
