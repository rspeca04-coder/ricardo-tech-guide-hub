import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import hero from "../assets/hero-workbench.jpg";
import { Badge, Pill, WHATSAPP, meta } from "../components/site";

export const Route = createFileRoute("/")({
  head: () => meta("Técnico de Informática em Rio Claro | Assistência Técnica", "Técnico de Informática em Rio Claro. Manutenção de computadores e notebooks, formatação, instalação de programas, remoção de vírus e suporte técnico especializado."),
  component: Index,
});

const services = [
  ["01", "Manutenção preventiva", "Limpeza interna, troca de pasta térmica e revisão de componentes para prolongar a vida útil."],
  ["02", "Upgrade de hardware", "Instalação de SSD, expansão de memória RAM e troca de fontes com garantia de funcionamento."],
  ["03", "Formatação e backup", "Reinstalação do sistema, recuperação de arquivos e cópia de segurança dos seus dados."],
] as const;

const socials = [
  ["Instagram 1", "https://instagram.com/tecno.fix"],
  ["Instagram 2", "https://instagram.com/tecno.fix2"],
  ["Facebook 1", "https://facebook.com/TecnoFix"],
  ["Facebook 2", "https://facebook.com/TecnoFix2"],
] as const;

function Index() {
  return (
    <>
      <section className="grid items-center gap-10 pt-10 md:grid-cols-2">
        <div>
          <Pill>Atendimento rápido em Campinas</Pill>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight md:text-6xl">
            Seu computador <span className="text-primary">voltando</span> ao ritmo.
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Manutenção completa, troca de peças, limpeza interna e formatação. Diagnóstico honesto e entrega no prazo — sem enrolação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-soft">
              <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
            </a>
            <Link to="/servicos" className="rounded-xl bg-card px-6 py-3.5 font-semibold shadow-soft">Ver serviços</Link>
          </div>
          <div className="mt-10 flex gap-8">
            {[['12+', 'anos de bancada'], ['4.9★', 'avaliação Google'], ['24h', 'prazo médio']].map(([n, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold">{n}</div>
                <div className="text-sm text-muted-foreground">{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-card p-4 shadow-soft">
          <img src={hero} alt="Bancada de manutenção de computadores com ferramentas e memórias RAM" width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section className="mt-20">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Serviços</h2>
          <Link to="/servicos" className="text-sm font-medium text-primary">Ver todos →</Link>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {services.map(([n, t, d]) => (
            <div key={n} className="rounded-2xl bg-card p-6 shadow-soft">
              <Badge text={n} />
              <h3 className="mt-6 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Downloads</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <DownloadCard badge="DR" title="Drivers" text="Pacote de drivers para áudio, vídeo, rede e chipset — compatível com Windows 10 e 11." tags={["Áudio Realtek", "Vídeo Intel/AMD", "Rede Wi-Fi"]} to="/drivers" label="Baixar drivers" />
          <DownloadCard badge="OS" title="Sistemas" text="Imagens de instalação otimizadas e leves, prontas para gravar em pendrive de forma segura." tags={["Windows 11", "Windows 10", "Linux Mint"]} to="/sistemas" label="Baixar sistemas" />
        </div>
      </section>

      <section className="mt-20 grid gap-8 rounded-3xl bg-secondary p-10 text-secondary-foreground md:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest opacity-70">● Fale conosco</span>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">Vamos resolver seu problema.</h2>
          <p className="mt-3 max-w-md opacity-75">Chame no WhatsApp para um diagnóstico rápido ou siga a TecnoFix para dicas de manutenção e ofertas.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WHATSAPP} className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">WhatsApp 19 98249-7244</a>
            {socials.map(([l, h]) => (
              <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-xl border border-secondary-foreground/20 px-4 py-3 text-sm">{l}</a>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-secondary-foreground/10 p-6">
          <h3 className="font-semibold">Atendimento</h3>
          <dl className="mt-4 space-y-3 text-sm">
            {[["Seg – Sex", "08h – 18h"], ["Sábado", "09h – 13h"], ["Retirada e entrega", "Disponível"]].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-secondary-foreground/10 pb-2"><dt className="opacity-70">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

function DownloadCard(p: { badge: string; title: string; text: string; tags: readonly string[]; to: "/drivers" | "/sistemas"; label: string }) {
  return (
    <div className="rounded-2xl bg-card p-7 shadow-soft">
      <Badge text={p.badge} />
      <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
      <p className="mt-2 text-muted-foreground">{p.text}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.tags.map((t) => <span key={t} className="rounded-full bg-muted px-3 py-1 text-xs">{t}</span>)}
      </div>
      <Link to={p.to} className="mt-6 inline-block rounded-xl bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground">{p.label}</Link>
    </div>
  );
}
