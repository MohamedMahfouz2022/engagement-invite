import { loginAction } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user?.app_metadata?.role === "admin") redirect("/admin");
  const { error } = await searchParams;
  return <main className="admin-shell login-shell" dir="rtl"><a href="/" className="back-home">← العودة للموقع</a><section className="login-card"><span className="admin-kicker">خاص بمدير المنصة</span><h1>تسجيل الدخول</h1><p>هذه اللوحة مخصصة لإدارة الدعوات ونشرها.</p>{error && <div className="notice notice-error">الحساب غير مصرح له بالدخول.</div>}<form action={loginAction} className="admin-form"><label>البريد الإلكتروني<input name="email" type="email" autoComplete="username" required/></label><label>كلمة المرور<input name="password" type="password" autoComplete="current-password" required/></label><button className="button">دخول لوحة الإدارة</button></form></section></main>;
}
