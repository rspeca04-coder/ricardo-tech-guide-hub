import { createFileRoute } from "@tanstack/react-router";
import { PlayCircle } from "lucide-react";
import { CtaBox, PageHero, meta } from "../components/site";

export const Route = createFileRoute("/tutorial")({
  head: () => meta("Tutoriais em vídeo · Ricardo Técnico de Informática", "Guias práticos para cuidar do seu computador, instalar sistemas e resolver problemas."),
  component: Tutorial,
});

const videos = [
  ["Como criar um pendrive bootável", "Passo a passo para gravar o Windows no pendrive e preparar o computador para formatação."],
  ["Como deixar o Windows mais rápido", "Ajustes simples de inicialização e limpeza de arquivos que melhoram o desempenho no dia a dia."],
  ["Como atualizar drivers com segurança", "Veja como identificar seu equipamento e instalar os drivers oficiais sem riscos."],
] as const;

function Tutorial() {
  return (
    <>
      <PageHero pill="Vídeos" title="Tutoriais em vídeo">
        Guias práticos passo a passo para cuidar do seu computador, instalar sistemas e resolver problemas do dia a dia.
      </PageHero>
      <p className="mt-8 rounded-2xl bg-accent p-5 text-sm text-accent-foreground">
        <strong>Novos vídeos:</strong> esta seção está pronta para receber seus tutoriais do YouTube ou arquivos de vídeo. Ficou com dúvida em algum passo? Chame no WhatsApp.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {videos.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-card p-4 shadow-soft">
            <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl bg-muted text-sm text-muted-foreground">
              <PlayCircle className="h-10 w-10" /> Espaço pronto para seu vídeo
            </div>
            <h2 className="mt-4 text-lg font-bold">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            <span className="mt-3 inline-block rounded-full bg-muted px-3 py-1 text-xs">Em breve</span>
          </div>
        ))}
      </div>
      <CtaBox title="Precisa de ajuda com algum procedimento?" text="Se preferir, fazemos a manutenção ou configuração completa para você." label="Falar no WhatsApp" />
    </>
  );
}
