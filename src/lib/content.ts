import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];
export type SocialLink = Database["public"]["Tables"]["social_links"]["Row"];
export type Video = Database["public"]["Tables"]["videos"]["Row"];
export type DownloadItem = Database["public"]["Tables"]["downloads"]["Row"];

export type SiteContent = {
  settings: SiteSettings;
  socialLinks: SocialLink[];
  videos: Video[];
  downloads: DownloadItem[];
};

const httpsUrl = z
  .string()
  .trim()
  .max(2000, "O link é muito longo.")
  .refine((value) => {
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "Informe um link completo começando com https://");

export function getYouTubeId(value: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    let id = "";
    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(host)) {
      if (url.pathname === "/watch") id = url.searchParams.get("v") ?? "";
      if (url.pathname.startsWith("/shorts/") || url.pathname.startsWith("/embed/")) {
        id = url.pathname.split("/").filter(Boolean)[1] ?? "";
      }
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

const youtubeUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((value) => value === "" || getYouTubeId(value) !== null, "Informe um link válido do YouTube ou deixe em branco.");

const id = z.string().uuid().optional();
const sortOrder = z.number().int().min(0).max(9999);

export const settingsInput = z.object({
  phoneDisplay: z.string().trim().min(8, "Informe o telefone com DDD.").max(30),
  whatsappNumber: z.string().trim().regex(/^\d{10,15}$/, "Use somente números, com país e DDD. Exemplo: 5519982497244."),
});

export const socialInput = z.object({
  id,
  platform: z.enum(["instagram", "facebook"]),
  label: z.string().trim().min(2).max(60),
  url: httpsUrl,
  sortOrder,
  active: z.boolean(),
});

export const videoInput = z.object({
  id,
  title: z.string().trim().min(2).max(140),
  description: z.string().trim().max(1000),
  youtubeUrl,
  sortOrder,
  active: z.boolean(),
});

export const downloadInput = z.object({
  id,
  category: z.enum(["driver", "iso"]),
  brand: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(140),
  info: z.string().trim().max(120),
  description: z.string().trim().max(1000),
  url: httpsUrl,
  sortOrder,
  active: z.boolean(),
});

export const deleteInput = z.object({ id: z.string().uuid() });

export function whatsappUrl(number: string) {
  return `https://wa.me/${number}`;
}
