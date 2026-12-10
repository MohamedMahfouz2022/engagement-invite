import Link from "next/link";
import { THEMES } from "@/lib/invitations";

export default function Home() {
  return <main className="platform-home" dir="rtl">
    <header className="platform-nav"><Link href="/" className="platform-brand"><span>✦</span> دعوة</Link><Link className="button" href="/admin/login">دخول الإدارة</Link></header>
    <section className="platform-hero"><span className="admin-kicker">منصة دعوات مناسبات</span><h1>لحظاتكم الجميلة،<br/><em>بدعوة تليق بها</em></h1><p>نصمّم دعوتكم ونجهّز رابطًا أنيقًا لمشاركتها مع الأحباب. إدارة بسيطة، تصاميم متنوعة، ورابط واحد سهل النشر.</p><Link className="button" href="/admin/login">ابدأ بإنشاء دعوة <span aria-hidden="true">←</span></Link><div className="hero-flourish" aria-hidden="true">❧</div></section>
    <section className="platform-steps"><article><b>١</b><h2>نجهز الدعوة</h2><p>نضيف الأسماء والموعد والمكان ونختار التصميم المناسب.</p></article><article><b>٢</b><h2>نرسل الرابط</h2><p>كل مناسبة لها رابط خاص جاهز للنسخ والمشاركة.</p></article><article><b>٣</b><h2>تشارك فرحتك</h2><p>المدعوون يشاهدون الدعوة من هواتفهم بسهولة.</p></article></section>
    <section className="platform-collection"><span className="admin-kicker">اختيارات تناسب ذوقكم</span><h2>مجموعة تصاميمنا</h2><div className="palette-row">{THEMES.map((theme) => <div className="palette-card" key={theme.id}><span className="palette-swatch" style={{ background: `linear-gradient(135deg,${theme.colors[0]},${theme.colors[1]})` }} /><strong>{theme.name}</strong><small>{theme.mood}</small></div>)}</div></section>
    <footer className="platform-footer">تفاصيل مناسبتكم في دعوة واحدة، ورابط خاص لمشاركتها.</footer>
  </main>;
}
