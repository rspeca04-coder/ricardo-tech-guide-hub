import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { meta } from "@/components/site";

export const Route = createFileRoute("/recuperar-senha")({
  head: () => ({ meta: [...meta("Recuperar senha · Ricardo", "Solicite um link para recuperar a senha do painel administrativo.").meta, { name: "robots", content: "noindex,nofollow" }] }),
  component: RecoverPassword,
});

function RecoverPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    });
    setLoading(false);
    if (error) {
      toast.error("Não foi possível enviar o link. Tente novamente.");
      return;
    }
    setSent(true);
  }

  return (
    <section className="mx-auto max-w-md py-16">
      <h1 className="text-4xl font-extrabold tracking-tight">Recuperar senha</h1>
      <p className="mt-3 text-muted-foreground">Enviaremos um link seguro para o e-mail administrativo.</p>
      {sent ? (
        <div className="mt-8 rounded-2xl bg-card p-7 shadow-soft">
          <p>Verifique seu e-mail e abra o link para criar uma nova senha.</p>
          <Link to="/auth" className="mt-5 inline-block font-semibold text-primary">Voltar para o login</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-5 rounded-2xl bg-card p-7 shadow-soft">
          <label className="block text-sm font-medium">E-mail
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border bg-background px-4 py-3" />
          </label>
          <button disabled={loading} className="w-full rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-60">{loading ? "Enviando..." : "Enviar link"}</button>
          <Link to="/auth" className="block text-center text-sm font-medium text-primary">Voltar para o login</Link>
        </form>
      )}
    </section>
  );
}
