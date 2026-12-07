import Link from 'next/link';
import { Download, LogOut, Palette, Trash2 } from 'lucide-react';
import { PasswordForm } from '@/components/account/PasswordForm';
import { DangerZone } from '@/components/account/DangerZone';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { storageMode } from '@/lib/db/local';

export const metadata = pageMeta({ title: 'Account Settings', description: 'Password, language, data export and account controls.', path: '/settings', noIndex: true });

export default async function SettingsPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const local = storageMode() === 'local';

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Account settings', 'إعدادات الحساب')}</h1>
        <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Security, language and your data.', 'الأمان واللغة وبياناتك.')}</p>
      </header>

      <PasswordForm />

      <section className="card p-5">
        <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Palette className="h-4 w-4" aria-hidden /> {pick(locale, 'Language & appearance', 'اللغة والمظهر')}</h2>
        <p className="mt-2 text-[12px] leading-5 text-ink-600">
          {pick(locale, 'Use the language switcher in the header to change the interface between English and Arabic instantly. Your choice is saved on this device and in your profile.', 'استخدم مفتاح اللغة في الهيدر لتغيير الواجهة بين الإنجليزي والعربي فورًا. اختيارك بيتحفظ على الجهاز وفي ملفك.')}
        </p>
        <Link href="/profile" className="mt-2 inline-flex text-[11.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'Edit profile & language preference', 'عدّل الملف وتفضيل اللغة')}</Link>
      </section>

      <section className="card p-5">
        <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Download className="h-4 w-4" aria-hidden /> {pick(locale, 'Your data', 'بياناتك')}</h2>
        <p className="mt-2 text-[12px] leading-5 text-ink-600">
          {local
            ? pick(locale, 'This build runs in local demo mode: your data is stored in a JSON file on the server that hosts this app (.data/courseno.json). It is not uploaded anywhere.', 'النسخة دي شغالة في وضع الديمو المحلي: بياناتك بتتخزن في ملف JSON على السيرفر اللي بيشغل التطبيق (.data/courseno.json). مابتترفعش لأي مكان.')
            : pick(locale, 'Your account data is stored in the configured database. Contact support to request a full export.', 'بيانات حسابك متخزنة في قاعدة البيانات المكونة. كلم الدعم لطلب نسخة كاملة من بياناتك.')}
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-xl bg-ink-50 p-3 text-center"><p className="font-display text-lg font-extrabold text-navy-950">{p.activity.length}</p><p className="text-[10px] font-semibold text-ink-400">{pick(locale, 'activity records', 'سجل نشاط')}</p></div>
          <div className="rounded-xl bg-ink-50 p-3 text-center"><p className="font-display text-lg font-extrabold text-navy-950">{p.vocab.length}</p><p className="text-[10px] font-semibold text-ink-400">{pick(locale, 'words tracked', 'كلمة متتبعة')}</p></div>
          <div className="rounded-xl bg-ink-50 p-3 text-center"><p className="font-display text-lg font-extrabold text-navy-950">{p.certificates.length}</p><p className="text-[10px] font-semibold text-ink-400">{pick(locale, 'certificates', 'شهادة')}</p></div>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><LogOut className="h-4 w-4" aria-hidden /> {pick(locale, 'Sessions', 'الجلسات')}</h2>
        <p className="mt-2 text-[12px] leading-5 text-ink-600">{pick(locale, 'Logging out clears the signed session cookie on this device.', 'تسجيل الخروج بيمسح كوكي الجلسة الموقعة على الجهاز ده.')}</p>
        <Link href="/login" className="btn-secondary mt-2 !py-2 !text-[12px]">{pick(locale, 'Manage login', 'إدارة الدخول')}</Link>
      </section>

      <DangerZone
        deleteLabel={pick(locale, 'Delete my account', 'احذف حسابي')}
        title={pick(locale, 'Danger zone', 'منطقة الخطر')}
        text={pick(locale, 'Account deletion is permanent. Demo accounts cannot be deleted; real accounts need an administrator to confirm the removal.', 'حذف الحساب نهائي. حسابات الديمو مابتتحذفش؛ الحسابات الحقيقية محتاجة مدير يأكد الإزالة.')}
      />

      <p className="flex items-center gap-1.5 text-[10.5px] text-ink-400"><Trash2 className="h-3 w-3" aria-hidden /> {pick(locale, 'Requesting deletion notifies the admin — nothing disappears silently.', 'طلب الحذف بيوصل للأدمن — مفيش حاجة بتختفي في صمت.')}</p>
    </div>
  );
}
