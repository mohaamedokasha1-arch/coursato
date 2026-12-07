import Link from 'next/link';
import { AuthShell } from '@/components/auth/AuthShell';
import { AuthAside } from '@/components/auth/AuthAside';
import { LoginForm } from '@/components/auth/LoginForm';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Props = { searchParams: Promise<{ next?: string; reset?: string }> };

export const metadata = pageMeta({ title: 'Log In', description: 'Log in to COURSENO to continue your English learning path, practice sessions and certificates.', path: '/login' });

export default async function LoginPage({ searchParams }: Props) {
  const { next, reset } = await searchParams;
  const locale = await serverLocale();
  return (
    <AuthShell
      title={pick(locale, 'Welcome back', 'أهلًا بيك تاني')}
      text={pick(locale, 'Log in to continue your learning path, missions and certificates.', 'سجّل الدخول تكمّل مسارك ومهامك وشهاداتك.')}
      footer={
        <>
          {pick(locale, 'New to COURSENO?', 'أول مرة مع كورسينو؟')}{' '}
          <Link href="/register" className="font-bold text-royal-700 hover:underline">
            {pick(locale, 'Create a free account', 'اعمل حساب مجاني')}
          </Link>
        </>
      }
      aside={<AuthAside locale={locale} />}
    >
      {reset === '1' && (
        <p className="mb-4 rounded-xl bg-mint-50 px-3 py-2 text-[12px] font-semibold text-mint-800">
          {pick(locale, 'Password updated. Log in with your new password.', 'تم تحديث كلمة السر. سجّل الدخول بكلمة السر الجديدة.')}
        </p>
      )}
      <LoginForm next={next} />
    </AuthShell>
  );
}
