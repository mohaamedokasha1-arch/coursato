import { AuthShell } from '@/components/auth/AuthShell';
import { ResetForm } from '@/components/auth/ResetForm';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Props = { searchParams: Promise<{ token?: string }> };

export const metadata = pageMeta({ title: 'Choose a New Password', description: 'Set a new password for your COURSENO account.', path: '/reset-password', noIndex: true });

export default async function ResetPage({ searchParams }: Props) {
  const { token } = await searchParams;
  const locale = await serverLocale();
  return (
    <AuthShell
      title={pick(locale, 'Choose a new password', 'اختار كلمة سر جديدة')}
      text={pick(locale, 'Your reset link is single-use and expires 30 minutes after it is created.', 'رابط الاسترجاع لمستخدم واحد وينتهي بعد ٣٠ دقيقة من إنشائه.')}
    >
      <ResetForm token={token ?? ''} />
    </AuthShell>
  );
}
