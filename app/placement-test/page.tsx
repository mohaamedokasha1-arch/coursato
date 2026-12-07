import { PageHeader } from '@/components/ui';
import { PlacementTest } from '@/components/placement/PlacementTest';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { PLACEMENT_DISCLAIMER } from '@/lib/placement';

export const metadata = pageMeta({
  title: 'Free English Placement Test — Estimate Your CEFR Level',
  description: 'A 30-question English placement test covering grammar, vocabulary, reading and listening with weighted scoring, CEFR estimation, strengths and weaknesses and course recommendations.',
  path: '/placement-test',
});

export default async function PlacementPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Placement Test"
        title={pick(locale, 'Find your English level', 'اعرف مستواك في الإنجليزي')}
        text={pick(
          locale,
          'Thirty questions across grammar, vocabulary, reading and listening. Weighted difficulty, real scoring, a CEFR estimate and a recommended course. About 15 minutes — no sign-up needed to see your result.',
          'ثلاثين سؤال في الجرامر والمفردات والقراءة والاستماع. صعوبة موزونة وتصحيح حقيقي وتقدير CEFR ودورة مقترحة. حوالي ربع ساعة — مش لازم تسجل عشان تشوف النتيجة.',
        )}
        tone="soft"
      >
        <p className="max-w-3xl rounded-xl border border-sun-200 bg-sun-50 px-3 py-2 text-[11.5px] leading-5 text-sun-900">{PLACEMENT_DISCLAIMER}</p>
      </PageHeader>
      <div className="container-x py-10">
        <PlacementTest />
      </div>
    </>
  );
}
