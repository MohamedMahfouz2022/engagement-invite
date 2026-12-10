## منصة دعوات مناسبات

منصة يديرها مالك واحد: ينشئ الدعوة نيابةً عن العميل، يختار تصميمًا، ينشر رابطًا عامًا لمشاهدته ومشاركته، ثم يؤرشف الدعوة عند انتهاء المناسبة. لا توجد حسابات للعملاء ولا نموذج تأكيد حضور.

## التقنية والصفحات

- Next.js 16 وReact 19.
- Supabase Auth لحساب المدير فقط، وSupabase Postgres لتخزين الدعوات.
- عشرة تصاميم أولية قابلة للإضافة لاحقًا.
- `/admin` لوحة خاصة، و`/i/{slug}` صفحة عامة للدعوة المنشورة.

## إعداد قاعدة البيانات

1. استخدم مشروع Supabase الظاهر على بطاقة Integrations في مشروع Vercel الحالي؛ **لا تنشئ قاعدة أو مشروع Supabase جديدًا**.
2. من Vercel افتح تكامل Supabase ثم **Manage → Open in Supabase**. في SQL Editor شغّل `supabase/migrations/202612100001_create_invitations.sql` مرة واحدة على قاعدة البيانات الموجودة.
3. أنشئ حسابًا واحدًا للمدير في Supabase Authentication، وعطّل التسجيل العام.
4. في SQL Editor، عيّن دور الإدارة لحسابك مع استبدال البريد:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'YOUR_ADMIN_EMAIL';
```

سجّل الخروج ثم الدخول مجددًا بعد تغيير الدور. سياسات قاعدة البيانات تتحقق من `app_metadata.role=admin`؛ لا تضع مفتاح `service_role` في واجهة العميل أو متغيرات `NEXT_PUBLIC_`.

## تشغيل محلي

```bash
npm ci
cp .env.example .env.local
```

للتطوير المحلي، اسحب متغيرات المشروع المرتبطة بـVercel إلى `.env.local` (أو انسخ URL والمفتاح العام من Supabase). يقبل التطبيق أسماء التكامل الحالية `NEXT_PUBLIC_SUPABASE_URL` و`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`، كما يدعم `SUPABASE_URL` و`SUPABASE_PUBLISHABLE_KEY` واسم المفتاح القديم `NEXT_PUBLIC_SUPABASE_ANON_KEY`. لا ترفع `.env.local` إلى GitHub. شغّل `npm run dev` ثم افتح `/admin/login`.

## إعداد Vercel

تكامل Supabase الظاهر على مشروع Vercel يزامن تلقائيًا متغيرات URL والمفتاح العام. تأكد من تفعيلها لبيئة Preview/Production ثم أعد النشر؛ لا تحتاج لإضافة قاعدة بيانات ثانية. اضبط فقط `NEXT_PUBLIC_SITE_URL` على النطاق الأساسي (مثل `https://your-domain.com`) لضمان ظهور روابط المشاركة الصحيحة؛ إذا تُرك فارغًا يستخدم النظام نطاق الإنتاج `VERCEL_PROJECT_PRODUCTION_URL` تلقائيًا، وأخيرًا `localhost` للتطوير المحلي. راجع [متغيرات تكامل Supabase على Vercel](https://supabase.com/docs/guides/integrations/vercel-marketplace).

## دورة حياة الدعوة

- احفظ الدعوة كمسودة، ثم انشرها من لوحة الإدارة.
- رابط المشاركة يظهر كاملًا في لوحة الإدارة مع زر لنسخه: `https://YOUR_DOMAIN/i/{slug}`.
- الأرشفة توقف الصفحة العامة مع الاحتفاظ ببياناتها في اللوحة؛ ويمكن استعادتها كمسودة.
- انتهاء الموعد يظهر كتذكير في اللوحة، والأرشفة يدوية حتى تختار أنت متى تتوقف الدعوة عن العرض.

> الإصدار الحالي لا يتضمن دفعًا إلكترونيًا أو رفع صور أو تأكيد حضور. يمكن إضافة الدفع وإدارة الصور بعد تثبيت دورة إنشاء الدعوة ونشرها.
