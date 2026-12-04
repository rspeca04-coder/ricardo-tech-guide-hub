import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { meta } from "@/components/site";

export const Route = createFileRoute("/redefinir-senha")({
  head: () => ({ meta: [...meta("Definir senha · Ricardo", "Defina a senha de acesso ao painel administrativo.").meta, { name: "robots", content: "noindex,nofollow" }] }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [allowed, setAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    setAllowed(params.get("type") === "recovery" || params.get("type") === "invite");
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (password !== confirmation) {
      toast.error("As senhas não coincidem.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) {
      toast.error("Não foi possível definir a senha. Abra novamente o link recebido.");
      return;
    }
    toast.success("Senha definida com sucesso.");
    await navigate({ to: "/admin" });
  }

  return (
    <section className="mx-auto max-w-md py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">Definir senha</h1>
      <p className="mt-3 text-muted-foreground">Crie uma senha com pelo menos 8 caracteres.</p>
      {allowed ? (
        <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl bg-card p-7 shadow-soft">
          <label className="block text-sm font-medium">Nova senha
            <input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border bg-background px-4 py-3" />
          </label>
          <label className="block text-sm font-medium">Repita a senha
            <input required minLength={8} type="password" autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className="mt-2 w-full rounded-xl border bg-background px-4 py-3" />
          </label>
          <button disabled={loading} className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">{loading ? "Salvando..." : "Salvar senha e entrar"}</button>
        </form>
      ) : (
        <div className="mt-8 rounded-2xl bg-card p-7 shadow-soft">
          <p>Abra esta página pelo link recebido no seu e-mail.</p>
          <Link to="/auth" className="mt-5 inline-block font-semibold text-primary">Voltar para o login</Link>
        </div>
      )}
    </section>
  );
}
