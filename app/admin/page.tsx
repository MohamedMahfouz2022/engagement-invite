import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { THEMES, getThemeName } from "@/lib/invitations";
import { changeInvitationStatus, logoutAction } from "@/app/admin/actions";
import CopyLinkButton from "@/app/admin/copy-link-button";

export const dynamic = "force-dynamic";
const statusLabels = { draft: "مسودة", published: "منشورة", archived: "مؤرشفة" };
const dateFormat = new Intl.DateTimeFormat("ar-EG", { dateStyle: "medium", timeStyle: "short" });
const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export default async function AdminDashboard() {
  const { supabase, user } = await requireAdmin();
  const { data: invitations, error } = await supabase.from("invitations").select("*").order("created_at", { ascending: false });
  return <main className="admin-shell" dir="rtl">
    <header className="admin-top"><div><span className="admin-kicker">مساحة عملك</span><h1>إدارة الدعوات</h1><p>مرحبًا {user.email} — أنشئ الدعوة وشارك رابطها مع العميل.</p></div><form action={logoutAction}><button className="button button-ghost">تسجيل الخروج</button></form></header>
    <section className="admin-actions"><div><strong>{invitations?.length ?? 0}</strong><span>دعوة إجمالًا</span></div><div><strong>{invitations?.filter((i) => i.status === "published").length ?? 0}</strong><span>منشورة</span></div><Link href="/admin/new" className="button">＋ إنشاء دعوة</Link></section>
    {error && <p className="notice notice-error">تعذر تحميل الدعوات. تأكد من إعداد قاعدة البيانات وتشغيل ملف migration.</p>}
    {invitations?.length ? <div className="invitation-list">{invitations.map((invite) => {
      const theme = THEMES.find((t) => t.id === invite.theme_id);
      const expired = new Date(invite.event_date).getTime() < Date.now();
      return <article className="invite-row" key={invite.id}>
        <div className="theme-swatch" style={{ background: theme ? `linear-gradient(135deg,${theme.colors[0]},${theme.colors[1]})` : "#e9e3da" }} aria-hidden="true" />
        <div className="invite-copy"><div className="invite-title"><h2>{invite.groom_name} &amp; {invite.bride_name}</h2><span className={`status status-${invite.status}`}>{statusLabels[invite.status as keyof typeof statusLabels]}</span>{expired && invite.status === "published" && <span className="status status-expired">انتهى الموعد</span>}</div><p>{dateFormat.format(new Date(invite.event_date))} · {invite.venue} · {getThemeName(invite.theme_id)}</p>{invite.status === "published" && <><code>{siteOrigin}/i/{invite.slug}</code><CopyLinkButton url={`${siteOrigin}/i/${invite.slug}`}/></>}</div>
        <div className="invite-controls"><Link className="button button-ghost" href={`/admin/${invite.id}/edit`}>تعديل</Link>{invite.status === "published" && <Link className="button button-ghost" href={`/i/${invite.slug}`} target="_blank">عرض</Link>}<form action={changeInvitationStatus}><input type="hidden" name="id" value={invite.id}/><input type="hidden" name="status" value={invite.status === "archived" ? "draft" : "archived"}/><button className="button button-ghost">{invite.status === "archived" ? "استعادة" : "أرشفة"}</button></form>{invite.status === "draft" && <form action={changeInvitationStatus}><input type="hidden" name="id" value={invite.id}/><input type="hidden" name="status" value="published"/><button className="button">نشر</button></form>}</div>
      </article>;
    })}</div> : <section className="empty-state"><span>✦</span><h2>لسه مفيش دعوات</h2><p>ابدأ بإنشاء أول دعوة واختر تصميمها.</p><Link href="/admin/new" className="button">إنشاء أول دعوة</Link></section>}
    <p className="admin-footnote">أرشفة الدعوة توقف عرضها للضيوف مع الاحتفاظ بسجلها. يمكن استعادتها لاحقًا.</p>
  </main>;
}
