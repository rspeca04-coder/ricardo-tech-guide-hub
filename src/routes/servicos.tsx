import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaBox, PageHero, meta } from "../components/site";

export const Route = createFileRoute("/servicos")({
  head: () => meta("Serviços · Ricardo Técnico de Informática", "Manutenção, upgrade, formatação, remoção de vírus, otimização e redes em Campinas."),
  component: Servicos,
});

const items = [
  ["Manutenção preventiva", "Limpeza interna completa, troca de pasta térmica, revisão de ventoinhas e componentes para prolongar a vida útil da máquina.", ["Limpeza de poeira", "Pasta térmica nova", "Teste de temperatura"]],
  ["Upgrade de hardware", "Instalação de SSD, expansão de memória RAM, troca de fonte e placa de vídeo — tudo configurado e testado.", ["SSD e HD", "Memória RAM", "Placa de vídeo"]],
  ["Formatação e backup", "Reinstalação limpa do sistema operacional com cópia de segurança dos seus arquivos, fotos e documentos.", ["Backup completo", "Sistema otimizado", "Programas essenciais"]],
  ["Remoção de vírus", "Varredura profunda, eliminação de malwares, spywares e reinstalação da proteção do sistema.", ["Varredura completa", "Antivírus configurado", "Navegação segura"]],
  ["Otimização de desempenho", "Seu PC lento? Ajustamos inicialização, removemos programas desnecessários e deixamos tudo rápido de novo.", ["Boot mais rápido", "Limpeza de arquivos", "Ajuste fino"]],
  ["Rede e Wi-Fi", "Configuração de rede doméstica, melhoria de sinal Wi-Fi e compartilhamento de impressoras e arquivos.", ["Configuração de roteador", "Repetidor de sinal", "Rede segura"]],
] as const;

function Servicos() {
  return (
    <>
      <PageHero pill="Nossos serviços" title={<>Tudo para o seu computador <span className="text-primary">funcionar bem.</span></>}>
        Diagnóstico gratuito, orçamento sem compromisso e garantia em todos os serviços. Cada máquina passa por verificação completa antes e depois.
      </PageHero>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map(([t, d, l]) => (
          <div key={t} className="rounded-2xl bg-card p-7 shadow-soft">
            <h3 className="text-lg font-bold">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {l.map((x) => <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <CtaBox title="Não achou o que precisa?" text="Chame no WhatsApp e descreva o problema — a gente encontra a solução." label="Pedir orçamento gratuito" />
    </>
  );
}
