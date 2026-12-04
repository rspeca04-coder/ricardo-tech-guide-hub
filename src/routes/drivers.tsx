import { createFileRoute } from "@tanstack/react-router";
import { Badge, CtaBox, PageHero, meta } from "../components/site";

export const Route = createFileRoute("/drivers")({
  head: () => meta("Baixar drivers · Ricardo Técnico de Informática", "Links oficiais dos fabricantes para baixar drivers Realtek, NVIDIA, AMD e Intel com segurança."),
  component: Drivers,
});

const brands = [
  ["RE", "Realtek", [["Áudio HD (Windows 10/11)", "≈ 300 MB", "https://www.realtek.com/Download/List?cate_id=593&menu_id=298"], ["Placa de rede Ethernet", "≈ 10 MB", "https://www.realtek.com/Download/List?cate_id=584&menu_id=296"]]],
  ["NV", "NVIDIA", [["GeForce (placa de vídeo)", "≈ 700 MB", "https://www.nvidia.com.br/drivers"]]],
  ["AM", "AMD", [["Adrenalin (vídeo e chipset)", "≈ 600 MB", "https://www.amd.com/pt/support"]]],
  ["IN", "Intel", [["Assistente de driver Intel", "≈ 3 MB", "https://www.intel.com.br/content/www/br/pt/download-center/detect.html"], ["Wi-Fi e Bluetooth", "≈ 50 MB", "https://www.intel.com.br/content/www/br/pt/download-center/wireless.html"]]],
] as const;

function Drivers() {
  return (
    <>
      <PageHero pill="Downloads" title="Baixar drivers">
        Links oficiais dos fabricantes para baixar drivers com segurança. Identifique o modelo do seu equipamento e escolha o pacote correto.
      </PageHero>
      <p className="mt-8 rounded-2xl bg-accent p-5 text-sm text-accent-foreground">
        <strong>Dica:</strong> não sabe qual driver precisa? Chame no WhatsApp que a gente identifica para você e instala remotamente.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {brands.map(([b, name, files]) => (
          <div key={name} className="rounded-2xl bg-card p-7 shadow-soft">
            <div className="flex items-center gap-4"><Badge text={b} /><h2 className="text-xl font-bold">{name}</h2></div>
            <div className="mt-5 space-y-3">
              {files.map(([t, size, href]) => (
                <a key={t} href={href} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 rounded-xl border p-4 transition-colors hover:bg-muted">
                  <span className="min-w-0"><span className="block font-medium">{t}</span><span className="text-xs text-muted-foreground">{size}</span></span>
                  <span className="shrink-0 text-sm font-semibold text-primary">Baixar</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <CtaBox title="Precisa de ajuda com a instalação?" text="Instalamos e configuramos todos os drivers para você." label="Falar no WhatsApp" />
    </>
  );
}
