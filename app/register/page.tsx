import Link from 'next/link';
import { AuthShell } from '@/components/auth/AuthShell';
import { AuthAside } from '@/components/auth/AuthAside';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({ title: 'Create a Free Account', description: 'Create a free COURSENO account for adults or a parent-supervised kids profile. Save progress, XP, vocabulary and certificates.', path: '/register' });

export default async function RegisterPage() {
  const locale = await serverLocale();
  return (
    <AuthShell
      title={pick(locale, 'Create your free account', 'اعمل حسابك المجاني')}
      text={pick(locale, 'One account, two worlds. Save progress, XP and certificates — no credit card needed.', 'حساب واحد وعالمين. احفظ تقدمك ونقاطك وشهاداتك — بدون بطاقة بنكية.')}
      footer={
        <>
          {pick(locale, 'Already have an account?', 'عندك حساب بالفعل؟')}{' '}
          <Link href="/login" className="font-bold text-royal-700 hover:underline">
            {pick(locale, 'Log in', 'سجّل الدخول')}
          </Link>
        </>
      }
      aside={<AuthAside locale={locale} />}
    >
      <RegisterForm />
    </AuthShell>
  );
}
