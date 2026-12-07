import Link from 'next/link';
import { AuthShell } from '@/components/auth/AuthShell';
import { ForgotForm } from '@/components/auth/ForgotForm';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Reset Your Password', description: 'Request a password reset link for your COURSENO account.', path: '/forgot-password' });

export default async function ForgotPage() {
  const locale = await serverLocale();
  return (
    <AuthShell
      title={pick(locale, 'Reset your password', 'استرجع كلمة السر')}
      text={pick(locale, 'Enter the email on your account and we will create a single-use reset link.', 'اكتب الإيميل اللي على حسابك وإحنا نعمل رابط استرجاع لمستخدم واحد.')}
      footer={
        <>
          {pick(locale, 'Remembered it?', 'افتكرتها؟')}{' '}
          <Link href="/login" className="font-bold text-royal-700 hover:underline">{pick(locale, 'Back to login', 'رجوع لتسجيل الدخول')}</Link>
        </>
      }
    >
      <ForgotForm />
    </AuthShell>
  );
}
