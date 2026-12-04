import { createServerFn } from "@tanstack/react-start";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { deleteInput, downloadInput, settingsInput, socialInput, videoInput, type SiteContent } from "./content";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

async function assertAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || !data) throw new Error("Acesso restrito ao administrador.");
}

function readError(error: unknown): never {
  console.error(error);
  throw new Error("Não foi possível carregar o conteúdo.");
}

function writeError(error: unknown): never {
  console.error(error);
  throw new Error("Não foi possível salvar a alteração.");
}

export const getPublicContent = createServerFn({ method: "GET" }).handler(async (): Promise<SiteContent> => {
  const supabase = publicClient();
  const [settings, socialLinks, videos, downloads] = await Promise.all([
    supabase.from("site_settings").select("*").single(),
    supabase.from("social_links").select("*").eq("active", true).order("sort_order").limit(100),
    supabase.from("videos").select("*").eq("active", true).order("sort_order").limit(100),
    supabase.from("downloads").select("*").eq("active", true).order("sort_order").limit(200),
  ]);
  if (settings.error) readError(settings.error);
  if (socialLinks.error) readError(socialLinks.error);
  if (videos.error) readError(videos.error);
  if (downloads.error) readError(downloads.error);
  return { settings: settings.data, socialLinks: socialLinks.data, videos: videos.data, downloads: downloads.data };
});

export const getAdminContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<SiteContent> => {
    await assertAdmin(context.supabase, context.userId);
    const [settings, socialLinks, videos, downloads] = await Promise.all([
      context.supabase.from("site_settings").select("*").single(),
      context.supabase.from("social_links").select("*").order("sort_order").limit(100),
      context.supabase.from("videos").select("*").order("sort_order").limit(100),
      context.supabase.from("downloads").select("*").order("sort_order").limit(200),
    ]);
    if (settings.error) readError(settings.error);
    if (socialLinks.error) readError(socialLinks.error);
    if (videos.error) readError(videos.error);
    if (downloads.error) readError(downloads.error);
    return { settings: settings.data, socialLinks: socialLinks.data, videos: videos.data, downloads: downloads.data };
  });

export const updateSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(settingsInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("site_settings").update({
      phone_display: data.phoneDisplay,
      whatsapp_number: data.whatsappNumber,
      updated_at: new Date().toISOString(),
    }).eq("id", true);
    if (error) writeError(error);
    return { ok: true };
  });

export const saveSocial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(socialInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const values = { platform: data.platform, label: data.label, url: data.url, sort_order: data.sortOrder, active: data.active };
    const result = data.id
      ? await context.supabase.from("social_links").update(values).eq("id", data.id)
      : await context.supabase.from("social_links").insert(values);
    if (result.error) writeError(result.error);
    return { ok: true };
  });

export const deleteSocial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(deleteInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("social_links").delete().eq("id", data.id);
    if (error) writeError(error);
    return { ok: true };
  });

export const saveVideo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(videoInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const values = { title: data.title, description: data.description, youtube_url: data.youtubeUrl, sort_order: data.sortOrder, active: data.active };
    const result = data.id
      ? await context.supabase.from("videos").update(values).eq("id", data.id)
      : await context.supabase.from("videos").insert(values);
    if (result.error) writeError(result.error);
    return { ok: true };
  });

export const deleteVideo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(deleteInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("videos").delete().eq("id", data.id);
    if (error) writeError(error);
    return { ok: true };
  });

export const saveDownload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(downloadInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const values = { category: data.category, brand: data.brand, title: data.title, info: data.info, description: data.description, url: data.url, sort_order: data.sortOrder, active: data.active };
    const result = data.id
      ? await context.supabase.from("downloads").update(values).eq("id", data.id)
      : await context.supabase.from("downloads").insert(values);
    if (result.error) writeError(result.error);
    return { ok: true };
  });

export const deleteDownload = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(deleteInput)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("downloads").delete().eq("id", data.id);
    if (error) writeError(error);
    return { ok: true };
  });
