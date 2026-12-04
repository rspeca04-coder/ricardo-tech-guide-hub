import { createFileRoute } from "@tanstack/react-router";
import { Badge, CtaBox, PageHero, meta } from "../components/site";

export const Route = createFileRoute("/sistemas")({
  head: () => meta("Baixar sistemas · Ricardo Técnico de Informática", "Imagens oficiais do Windows 11, Windows 10, Linux Mint e Ubuntu para pendrive bootável."),
  component: Sistemas,
});

const systems = [
  ["WI", "Windows 11", "64-bit · ≈ 5,5 GB", "Versão mais recente do Windows. Requer TPM 2.0 e processador compatível.", "https://www.microsoft.com/pt-br/software-download/windows11"],
  ["WI", "Windows 10", "64-bit · ≈ 5 GB", "Estável e compatível com a maioria dos computadores. Ideal para máquinas mais antigas.", "https://www.microsoft.com/pt-br/software-download/windows10"],
  ["LI", "Linux Mint", "Gratuito · ≈ 2,5 GB", "Sistema leve e gratuito, perfeito para dar vida nova a computadores antigos.", "https://linuxmint.com/download.php"],
  ["UB", "Ubuntu", "Gratuito · ≈ 5 GB", "Distribuição Linux popular, com visual moderno e grande suporte da comunidade.", "https://ubuntu.com/download/desktop"],
] as const;

function Sistemas() {
  return (
    <>
      <PageHero pill="Downloads" title="Baixar sistemas">
        Imagens oficiais de instalação, prontas para gravar em um pendrive bootável de forma segura.
      </PageHero>
      <p className="mt-8 rounded-2xl bg-accent p-5 text-sm text-accent-foreground">
        <strong>Como instalar:</strong> baixe a imagem, grave em um pendrive de 8 GB ou mais com a ferramenta oficial e inicie o computador pelo pendrive. Se preferir, a gente faz tudo para você.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {systems.map(([b, name, info, d, href]) => (
          <div key={name} className="rounded-2xl bg-card p-7 shadow-soft">
            <div className="flex items-center gap-4"><Badge text={b} /><div><h2 className="text-xl font-bold">{name}</h2><p className="text-xs text-muted-foreground">{info}</p></div></div>
            <p className="mt-4 text-muted-foreground">{d}</p>
            <a href={href} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-xl bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground">Baixar {name}</a>
          </div>
        ))}
      </div>
      <CtaBox title="Formatação completa com backup" text="Instalamos o sistema, salvamos seus arquivos e deixamos tudo pronto para usar." label="Agendar formatação" />
    </>
  );
}
