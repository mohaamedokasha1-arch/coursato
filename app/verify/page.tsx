import { PageHeader } from '@/components/ui';
import { VerifyPanel } from '@/components/cert/VerifyPanel';
import { findCertificate } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Props = { searchParams: Promise<{ id?: string }> };

export const metadata = pageMeta({
  title: 'Verify a COURSENO Certificate',
  description: 'Check whether a COURSENO certificate is genuine using its printed certificate ID. No account needed.',
  path: '/verify',
});

export default async function VerifyPage({ searchParams }: Props) {
  const { id } = await searchParams;
  const locale = await serverLocale();
  const cert = id ? await findCertificate(id.trim().toUpperCase()) : null;
  return (
    <>
      <PageHeader
        eyebrow="Certificate Verification"
        title={pick(locale, 'Check a certificate', 'تحقق من شهادة')}
        text={pick(locale, 'Enter the certificate ID printed at the bottom of the PDF. Verification is public — employers and schools can check it without an account.', 'اكتب رقم الشهادة المطبوع تحت في الـ PDF. التحقق متاح للجميع — أصحاب العمل والمدارس يقدروا يتأكدوا من غير حساب.')}
        tone="soft"
      />
      <div className="container-x py-12">
        <VerifyPanel
          initialId={id}
          initialCert={cert ? { ...cert } : null}
        />
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-ink-200 bg-white p-5">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'What verification confirms', 'التحقق بيثبت إيه')}</h2>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-5 text-ink-600">
            <li>• {pick(locale, 'The certificate ID exists in the COURSENO database.', 'رقم الشهادة موجود في قاعدة بيانات كورسينو.')}</li>
            <li>• {pick(locale, 'The holder completed every lesson in the named course.', 'صاحب الشهادة أكمل كل دروس الدورة المذكورة.')}</li>
            <li>• {pick(locale, 'The name and issue date match the original record.', 'الاسم وتاريخ الإصدار مطابقين للسجل الأصلي.')}</li>
          </ul>
          <p className="mt-3 text-[10.5px] leading-4 text-ink-400">
            {pick(locale, 'It does not certify a speaking level — speaking and writing quality require human assessment.', 'مابيثبتش مستوى محادثة — جودة المحادثة والكتابة محتاجة تقييم بشري.')}
          </p>
        </div>
      </div>
    </>
  );
}
