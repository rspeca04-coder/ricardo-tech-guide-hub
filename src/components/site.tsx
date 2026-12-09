import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { publicContentQueryOptions } from "@/lib/content.queries";
import { whatsappUrl } from "@/lib/content";
import logoAsset from "@/assets/logo-ricardo.png.asset.json";

// Fallback usado pelas seções públicas que ainda não foram migradas para o conteúdo do painel.
export const WHATSAPP = "https://wa.me/5519982497244";

const nav = [
  { to: "/", label: "Home" },
  { to: "/servicos", label: "Serviços" },
  { to: "/drivers", label: "Drivers" },
  { to: "/sistemas", label: "Sistemas" },
  { to: "/tutorial", label: "Tutorial" },
  { to: "/contato", label: "Contato" },
] as const;

export function usePublicContent() {
  return useSuspenseQuery(publicContentQueryOptions).data;
}

export function Header({ isSignedIn }: { isSignedIn: boolean }) {
  const { settings } = usePublicContent();
  const whatsapp = whatsappUrl(settings.whatsapp_number);
  return (
    <header className="mx-auto max-w-6xl px-4 pt-4">
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-card px-4 py-3 shadow-soft sm:px-5">
        <Link to="/" aria-label="Ricardo · Técnico de Informática — ir para o início" className="shrink-0">
          <img
            src={logoAsset.url}
            alt="Ricardo · Técnico de Informática"
            width={1939}
            height={501}
            fetchPriority="high"
            className="h-11 w-auto md:h-14"
          />
        </Link>
        <nav className="hidden gap-5 text-sm lg:flex xl:gap-6">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "font-medium text-primary" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/admin" className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "font-medium text-primary" }}>
            {isSignedIn ? "Painel" : "Admin"}
          </Link>
        </nav>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="shrink-0 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">Orçamento</a>
      </div>
      <nav className="mt-3 flex gap-4 overflow-x-auto px-1 text-sm lg:hidden">
        {nav.map((n) => (
          <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="shrink-0 text-muted-foreground" activeProps={{ className: "font-medium text-primary" }}>{n.label}</Link>
        ))}
        <Link to="/admin" className="shrink-0 text-muted-foreground" activeProps={{ className: "font-medium text-primary" }}>{isSignedIn ? "Painel" : "Admin"}</Link>
      </nav>
    </header>
  );
}

export function Footer() {
  const { settings } = usePublicContent();
  return (
    <footer className="mx-auto mt-20 max-w-6xl px-4 pb-10 text-sm text-muted-foreground">
      <div className="flex flex-col justify-between gap-2 border-t pt-6 sm:flex-row">
        <span>© {new Date().getFullYear()} Ricardo · Técnico de Informática · Campinas</span>
        <a href={whatsappUrl(settings.whatsapp_number)} target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp {settings.phone_display}</a>
      </div>
    </footer>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-primary shadow-soft">● {children}</span>;
}

export function PageHero({ pill, title, children }: { pill: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="pt-16">
      <Pill>{pill}</Pill>
      <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{children}</p>
    </section>
  );
}

export function Badge({ text }: { text: string }) {
  return <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-bold text-accent-foreground">{text}</span>;
}

export function CtaBox({ title, text, label }: { title: string; text: string; label: string }) {
  const { settings } = usePublicContent();
  return (
    <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl bg-secondary p-10 text-secondary-foreground md:flex-row md:items-center">
      <div>
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <p className="mt-2 opacity-75">{text}</p>
      </div>
      <a href={whatsappUrl(settings.whatsapp_number)} target="_blank" rel="noreferrer" className="shrink-0 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">{label}</a>
    </section>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
