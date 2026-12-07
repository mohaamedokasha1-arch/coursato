import Link from 'next/link';
import { Award, CheckCircle2, Download, ExternalLink, GraduationCap } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate, levelLabel } from '@/lib/utils';

export const metadata = pageMeta({ title: 'My Certificates', description: 'Verifiable COURSENO certificates earned on genuine course completion.', path: '/certificates', noIndex: true });

export default async function CertificatesPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'My certificates', 'شهاداتي')}</h1>
          <p className="mt-1 max-w-2xl text-[13px] leading-6 text-ink-500">
            {pick(
              locale,
              'A certificate is issued automatically when every lesson in a course is completed — never before. Each has a unique ID anyone can check on the public verification page.',
              'الشهادة بتتصدر تلقائيًا لما كل دروس الدورة تخلص — مش قبل كده. كل شهادة ليها رقم فريد أي حد يقدر يتأكد منه في صفحة التحقق.',
            )}
          </p>
        </div>
        <Link href="/verify" className="btn-secondary !py-2 !text-[12px]"><ExternalLink className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Verification page', 'صفحة التحقق')}</Link>
      </header>

      {p.certificates.length === 0 ? (
        <EmptyState
          icon={<Award className="h-6 w-6" aria-hidden />}
          title={pick(locale, 'No certificates yet', 'لسه مفيش شهادات')}
          text={pick(locale, 'Complete 100% of a certifying course and your certificate appears here instantly with a PDF download.', 'أكمل ١٠٠٪ من دورة بتصدر شهادة وهتظهر هنا فورًا مع تحميل PDF.')}
          action={<Link href="/my-courses" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'See my courses', 'شوف دوراتي')}</Link>}
        />
      ) : (
        <div className="space-y-4">
          {p.certificates.map((c) => (
            <article key={c.id} className="overflow-hidden rounded-2xl border border-mint-200 bg-white shadow-card">
              <div className="flex items-start justify-between gap-3 border-b border-mint-100 bg-gradient-to-r from-mint-50 to-transparent px-5 py-3">
                <p className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-mint-800">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Verified completion', 'إتمام موثق')}
                </p>
                <p className="font-mono text-[10.5px] font-bold text-ink-400">{c.verifyId}</p>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-400">{pick(locale, 'Certificate of completion', 'شهادة إتمام')}</p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-navy-950">{c.courseTitle}</h2>
                <p className="mt-1 text-[12.5px] text-ink-500">{pick(locale, 'Awarded to', 'ممنوحة لـ')} <span className="font-bold text-navy-900">{c.studentName}</span> · {levelLabel(c.level, locale)} · {formatDate(c.issuedAt, locale)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={`/api/certificates/${encodeURIComponent(c.verifyId)}`} className="btn-primary !py-2 !text-[12px]" download>
                    <Download className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Download PDF', 'حمّل PDF')}
                  </a>
                  <Link href={`/verify?id=${c.verifyId}`} className="btn-secondary !py-2 !text-[12px]">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Public verification', 'التحقق العام')}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
        <h2 className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><GraduationCap className="h-4 w-4" aria-hidden /> {pick(locale, 'How completion is checked', 'الإتمام بيتحقق إزاي')}</h2>
        <p className="mt-1.5 text-[11.5px] leading-5 text-ink-500">
          {pick(locale, 'The server counts completed lesson records for the course on every completion. When the count equals the course total, the certificate row is created and a notification is sent.', 'السيرفر بيعد سجلات الدروس المكتملة للدورة مع كل إتمام. لما العدد يساوي إجمالي الدورة، بيتعمل صف الشهادة وبيتبعت إشعار.')}
        </p>
      </div>
    </div>
  );
}
