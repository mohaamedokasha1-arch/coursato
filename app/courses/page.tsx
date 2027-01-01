import { PageHeader } from '@/components/ui';
import { Catalogue } from '@/components/courses/Catalogue';
import { SchoolTrack } from '@/components/curriculum/SchoolTrack';
import { getAllCourses } from '@/lib/db/queries';
import { games } from '@/data/games';
import { kidsUnits } from '@/data/kids-units';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Courses — School curriculum Grade 1-12 plus English Pre-A1 to C2',
  description: 'Browse every COURSENO course: CEFR paths from Pre-A1 to C2, plus Interview English, Business English, Travel, Programming, Customer Service, Presentations and Academic English.',
  path: '/courses',
});

export default async function CoursesPage() {
  const locale = await serverLocale();
  const courses = (await getAllCourses()).filter((c) => c.published);
  const adult = courses.filter((c) => c.audience === 'adults');
  return (
    <>
      <PageHeader
        eyebrow={pick(locale, 'Course Catalogue', 'كتالوج الدورات')}
        title={pick(locale, 'Every path, clearly mapped', 'كل المسارات واضحة قدامك')}
        text={pick(
          locale,
          'Seven CEFR levels plus specialist courses for real situations. Each module is built from real grammar, vocabulary, reading, listening and writing content — not a list of video titles.',
          'سبع مستويات CEFR بالإضافة لدورات متخصصة لمواقف حقيقية. كل وحدة مبنية من محتوى حقيقي في الجرامر والمفردات والقراءة والاستماع والكتابة — مش قائمة عناوين فيديوهات.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <SchoolTrack />
        <Catalogue items={adult} />
        <div className="mt-12 rounded-2xl border border-grape-200 bg-grape-50/40 p-5 sm:flex sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden>🦉</span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-navy-950">{pick(locale, 'Learning with a little one?', 'بتتعلم مع طفل صغير؟')}</h2>
              <p className="text-[12.5px] text-ink-500">{pick(locale, `COURSENO Kids has ${kidsUnits.length} units, ${games.length} games and a parent dashboard.`, `كورسينو كيدز فيه ${kidsUnits.length} وحدة و${games.length} لعبة ولوحة متابعة لولي الأمر.`)}</p>
            </div>
          </div>
          <a href="/kids" className="btn-secondary mt-3 sm:mt-0">{pick(locale, 'Visit the Kids world', 'ادخل عالم الأطفال')}</a>
        </div>
      </div>
    </>
  );
}
