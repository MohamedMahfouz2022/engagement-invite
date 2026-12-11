"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_THEME_ID, MAX_THEME_ID, MIN_THEME_ID, createSlug } from "@/lib/invitations";
import { wallClockToInstant } from "@/lib/time";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user || data.user.app_metadata?.role !== "admin") {
    if (data.user) await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }
  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveInvitation(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const groom = String(formData.get("groom_name") ?? "").trim();
  const bride = String(formData.get("bride_name") ?? "").trim();
  const eventDate = String(formData.get("event_date") ?? "");
  const venue = String(formData.get("venue") ?? "").trim();
  const themeId = Number(formData.get("theme_id") ?? DEFAULT_THEME_ID);
  const slugRaw = String(formData.get("slug") ?? "").trim().toLowerCase();
  // The form sends Cairo wall time; store the instant it names.
  const parsedDate = wallClockToInstant(eventDate);
  if (!groom || !bride || !eventDate || !parsedDate || !venue || !Number.isInteger(themeId) || themeId < MIN_THEME_ID || themeId > MAX_THEME_ID) redirect("/admin/new?error=missing");
  const slug = slugRaw || createSlug();
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) redirect("/admin/new?error=slug");
  const payload = {
    slug, title: String(formData.get("title") ?? `${groom} و ${bride}`).trim() || `${groom} و ${bride}`,
    groom_name: groom, bride_name: bride, event_date: parsedDate.toISOString(),
    venue, address: String(formData.get("address") ?? "").trim() || null,
    map_url: String(formData.get("map_url") ?? "").trim() || null,
    message: String(formData.get("message") ?? "").trim() || null,
    theme_id: themeId,
    status: String(formData.get("status") ?? "draft"),
    updated_at: new Date().toISOString(),
  };
  if (!["draft", "published", "archived"].includes(payload.status)) payload.status = "draft";
  const result = id
    ? await supabase.from("invitations").update(payload).eq("id", id)
    : await supabase.from("invitations").insert(payload);
  if (result.error) redirect(`/admin/${id ? `${id}/edit` : "new"}?error=${encodeURIComponent(result.error.code === "23505" ? "duplicate" : "save")}`);
  revalidatePath("/admin");
  revalidatePath(`/i/${slug}`);
  redirect("/admin?saved=1");
}

export async function changeInvitationStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!["draft", "published", "archived"].includes(status)) redirect("/admin");
  const { data } = await supabase.from("invitations").update({ status, updated_at: new Date().toISOString() }).eq("id", id).select("slug").single();
  if (data?.slug) revalidatePath(`/i/${data.slug}`);
  revalidatePath("/admin");
  redirect("/admin");
}
