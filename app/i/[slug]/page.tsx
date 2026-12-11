import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getTheme } from "@/lib/invitations";
import { INVITATION_TIME_ZONE } from "@/lib/time";
import FloralLetterpress from "@/components/designs/FloralLetterpress";
import FloralClassic from "@/components/designs/FloralClassic";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
async function getInvitation(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("invitations").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const invite = await getInvitation(slug);
  if (!invite) return { title: "الدعوة غير متاحة" };
  return { title: `دعوة ${invite.groom_name} و${invite.bride_name}`, description: invite.message || `يسعدنا دعوتكم لمشاركة ${invite.groom_name} و${invite.bride_name} فرحتهما`, openGraph: { title: `دعوة ${invite.groom_name} و${invite.bride_name}`, description: `${invite.venue} · ${new Date(invite.event_date).toLocaleDateString("ar-EG", { timeZone: INVITATION_TIME_ZONE })}`, type: "website" } };
}
export default async function PublicInvitation({ params }: Props) {
  const { slug } = await params;
  const invite = await getInvitation(slug);
  if (!invite) notFound();
  const theme = getTheme(invite.theme_id);
  const date = new Date(invite.event_date);
  const dateText = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: INVITATION_TIME_ZONE }).format(date).replace(/،\s*/, " ");
  const timeText = new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit", timeZone: INVITATION_TIME_ZONE }).format(date);
  const link = typeof invite.map_url === "string" && /^https?:\/\//i.test(invite.map_url) ? invite.map_url : null;
  const card = {
    groom: invite.groom_name,
    bride: invite.bride_name,
    eventLabel: "حفل الخطوبة",
    message: invite.message || "يسعدنا حضوركم ومشاركتنا فرحتنا",
    dateText,
    timeText,
    venue: invite.venue,
    address: invite.address ?? null,
    mapUrl: link,
  };
  if (theme.design === "floral-classic") return <FloralClassic {...card} />;
  return <FloralLetterpress {...card} />;
}
