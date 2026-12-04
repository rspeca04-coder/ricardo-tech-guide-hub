import { createFileRoute } from "@tanstack/react-router";
import { PageHero, WHATSAPP, meta } from "../components/site";

export const Route = createFileRoute("/contato")({
  head: () => meta("Contato · Ricardo Técnico de Informática", "WhatsApp, Instagram e Facebook da TecnoFix. Atendimento em Campinas e região."),
  component: Contato,
});

const channels = [
  ["WhatsApp", "Atendimento direto com o técnico. Resposta rápida em horário comercial.", "(19) 98249-7244", WHATSAPP],
  ["Instagram 1", "Dicas de manutenção, antes e depois de serviços e promoções.", "@tecno.fix", "https://instagram.com/tecno.fix"],
  ["Instagram 2", "Segundo perfil: vídeos rápidos, tutoriais e bastidores.", "@tecno.fix2", "https://instagram.com/tecno.fix2"],
  ["Facebook 1", "Novidades, avaliações de clientes e contato por mensagem.", "/TecnoFix", "https://facebook.com/TecnoFix"],
  ["Facebook 2", "Segunda página: ofertas, grupos de atendimento e anúncios.", "/TecnoFix2", "https://facebook.com/TecnoFix2"],
] as const;

function InfoCard({ title, rows }: { title: string; rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="rounded-2xl bg-card p-7 shadow-soft">
      <h2 className="text-lg font-bold">{title}</h2>
      <dl className="mt-4 space-y-3 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between border-b pb-2"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}

function Contato() {
  return (
    <>
      <PageHero pill="Fale conosco" title="Vamos resolver seu problema.">
        Chame no WhatsApp para um diagnóstico rápido ou siga a TecnoFix nas redes sociais para dicas de manutenção e ofertas.
      </PageHero>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {channels.map(([t, d, h, href], i) => (
          <a key={t} href={href} target="_blank" rel="noreferrer" className={`rounded-2xl p-7 shadow-soft transition-transform hover:-translate-y-1 ${i === 0 ? "bg-primary text-primary-foreground" : "bg-card"}`}>
            <h2 className="text-lg font-bold">{t}</h2>
            <p className="mt-2 text-sm opacity-75">{d}</p>
            <p className="mt-4 font-semibold">{h} →</p>
          </a>
        ))}
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <InfoCard title="Horário de atendimento" rows={[["Segunda – Sexta", "08h – 18h"], ["Sábado", "09h – 13h"], ["Domingo", "Fechado"]]} />
        <InfoCard title="Atendimento" rows={[["Região", "Campinas e região"], ["Retirada e entrega", "Disponível"], ["Diagnóstico", "Gratuito"]]} />
      </div>
    </>
  );
}
