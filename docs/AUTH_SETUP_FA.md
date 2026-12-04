# راه‌اندازی ورود و عضویت بازارچه

نشانی عملیاتی: `https://bazaarak.dysgroup.ir`

## روش کار فعلی
- ثبت‌نام با شماره موبایل و رمز (حداقل ۱۲ نویسه) انجام می‌شود و حساب در وضعیت «در انتظار تأیید» می‌ماند.
- مدیر از دکمه «مدیریت اعضا» حساب را تأیید می‌کند؛ بعد از آن ورود ممکن است.
- مدیر می‌تواند نقش «فروشنده» بدهد یا حساب را مسدود کند.
- اولین مدیر فقط با مسیر `POST /api/admin/bootstrap` و Secret راه‌اندازی ساخته می‌شود.

## ۱) فایل‌ها
این فایل‌ها را در GitHub با همین مسیرها جایگزین و روی `main` Commit کنید:
- `worker/src/index.js`
- `worker/wrangler.toml`
- `worker/tests/worker.test.js`
- `docs/AUTH_SETUP_FA.md`

بعد از Commit، Workflow با نام `Deploy Bazaarak to Cloudflare` تست‌ها را اجرا و Deploy می‌کند. این Deploy دامنه `bazaarak.dysgroup.ir` را هم به Worker وصل می‌کند.

## ۲) Migrationها
در GitHub بخش Actions، Workflow با نام `Apply D1 Migrations` را اجرا کنید (`apply_migrations=true`). اگر قبلاً اجرا شده باشد، فقط مواردی که مانده‌اند اعمال می‌شوند. جدول‌های `auth_sessions` و `auth_rate_limits` باید ساخته شده باشند، وگرنه ورود خطا می‌دهد.

فایل‌های `0001_initial.sql` و `0002_*.sql` را تغییر نام ندهید و ویرایش نکنید.

## ۳) Secretها
در Cloudflare: Workers & Pages > `bazaarak-marketplace` > Settings > Variables and Secrets، این دو Secret را از نوع Secret بسازید:
- `SESSION_SECRET`: متن تصادفی حداقل ۳۲ نویسه
- `BOOTSTRAP_ADMIN_SECRET`: متن تصادفی حداقل ۳۲ نویسه، فقط برای ساخت مدیر اولیه

اگر `SESSION_SECRET` تنظیم نشده باشد، ورود پیام «تنظیمات سرور ناقص است» می‌دهد.

## ۴) ساخت مدیر اولیه
صفحه `https://bazaarak.dysgroup.ir/bootstrap-admin.html` را باز کنید، Secret راه‌اندازی و اطلاعات مدیر را وارد کنید.

اگر قبلاً با همان شماره ثبت‌نام کرده‌اید و حساب شما در انتظار تأیید مانده، همان حساب به مدیر ارتقا می‌یابد و رمز با رمز جدید جایگزین می‌شود. این کار فقط وقتی ممکن است که هنوز هیچ مدیری وجود نداشته باشد.

بعد از موفقیت:
1. Secret با نام `BOOTSTRAP_ADMIN_SECRET` را از Cloudflare حذف کنید.
2. فایل `public/bootstrap-admin.html` را از مخزن GitHub حذف کنید.

## ۵) APIهای احراز هویت
- `POST /api/auth/register`: `phone`, `password`, `display_name`, `city_code`, `city_name`
- `POST /api/auth/login`: `phone`, `password`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/admin/users?status=pending|active|blocked`
- `POST /api/admin/users/:id/approve`، `/block`، `/role`
- `POST /api/admin/bootstrap`: فقط یک بار

## ۶) نکات
- نشست در کوکی `__Host-bazaarak_session` با `HttpOnly`, `Secure`, `SameSite=Strict` نگهداری می‌شود؛ پس رابط و API باید روی یک دامنه باشند.
- ورود بیش از ۱۰ بار اشتباه در ۱۵ دقیقه برای یک شماره موقتاً مسدود می‌شود.
- بازیابی رمز، تغییر شماره و ورود دومرحله‌ای هنوز پیاده‌سازی نشده‌اند.
