import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getTheme } from "@/lib/invitations";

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
  return { title: `دعوة ${invite.groom_name} و${invite.bride_name}`, description: invite.message || `يسعدنا دعوتكم لمشاركة ${invite.groom_name} و${invite.bride_name} فرحتهما`, openGraph: { title: `دعوة ${invite.groom_name} و${invite.bride_name}`, description: `${invite.venue} · ${new Date(invite.event_date).toLocaleDateString("ar-EG")}`, type: "website" } };
}
export default async function PublicInvitation({ params }: Props) {
  const { slug } = await params;
  const invite = await getInvitation(slug);
  if (!invite) notFound();
  const theme = getTheme(invite.theme_id);
  const date = new Date(invite.event_date);
  const dateText = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(date);
  const timeText = new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit" }).format(date);
  const link = typeof invite.map_url === "string" && /^https?:\/\//i.test(invite.map_url) ? invite.map_url : null;
  const frameStyle = { "--theme-primary": theme.colors[0], "--theme-accent": theme.colors[1] } as React.CSSProperties;
  return <main className={`public-invite theme-${invite.theme_id}`} style={frameStyle} dir="rtl">
    <div className="invite-paper"><span className="invite-eyebrow">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</span><div className="invite-ornament" aria-hidden="true">✦</div><p className="invite-intro">بكل الحب والفرح، ندعوكم لمشاركتنا</p><h1>{invite.groom_name}<span>&amp;</span>{invite.bride_name}</h1><p className="invite-event-label">حفل الخطوبة</p><p className="invite-message">{invite.message || "يسعدنا حضوركم ومشاركتكم فرحتنا"}</p><div className="invite-details"><div><small>التاريخ</small><strong>{dateText}</strong></div><div><small>الوقت</small><strong>{timeText}</strong></div><div><small>المكان</small><strong>{invite.venue}</strong></div>{invite.address && <div><small>العنوان</small><strong>{invite.address}</strong></div>}</div>{link && <a className="invite-map" href={link} target="_blank" rel="noopener noreferrer">عرض الموقع على الخريطة ↗</a>}<div className="invite-ornament" aria-hidden="true">❧</div><p className="invite-closing">حضوركم يسعدنا ويكمل فرحتنا</p></div><footer className="public-footer">دعوة إلكترونية خاصة</footer>
  </main>;
}
