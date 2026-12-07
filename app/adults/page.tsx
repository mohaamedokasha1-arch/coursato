import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Headphones, Languages, Sparkles, Target } from 'lucide-react';
import { PageHeader, Stat } from '@/components/ui';
import { Coco } from '@/components/brand/Coco';
import { adultCourses } from '@/data/courses';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'COURSENO Adults — English for Work, Study and Travel',
  description: 'A structured adult English path from Pre-A1 to C2 plus specialist courses in interviews, business, travel, programming, customer service, presentations and academic English.',
  path: '/adults',
});

export default async function AdultsPage() {
  const locale = await serverLocale();
  const paths = adultCourses.filter((c) => c.slug.match(/^(pre-a1-starter|a1-beginner|a2-elementary|b1-intermediate|b2-upper-intermediate|c1-advanced|c2-proficiency)$/));
  const specialists = adultCourses.filter((c) => !paths.includes(c));
  const levels = [
    { id: 'pre-a1', title: 'Pre-A1', focus: 'First words and sentence patterns', focusAr: 'أول كلمات وأنماط جمل', is: 'Alphabet, be, pronouns, numbers' },
    { id: 'a1', title: 'A1', focus: 'Survival English', focusAr: 'إنجليزي البقاء', is: 'Present simple, ordering, directions' },
    { id: 'a2', title: 'A2', focus: 'Daily life and travel', focusAr: 'حياة يومية وسفر', is: 'Continuous tenses, comparisons, informal writing' },
    { id: 'b1', title: 'B1', focus: 'Work and independence', focusAr: 'شغل واستقلال', is: 'Perfect tenses, modals, conditionals' },
    { id: 'b2', title: 'B2', focus: 'Fluency and argument', focusAr: 'طلاقة وجدال', is: 'Passive, reported speech, structured essays' },
    { id: 'c1', title: 'C1', focus: 'Precision and register', focusAr: 'دقة ومستوى لغوي', is: 'Inversion, hedging, academic analysis' },
    { id: 'c2', title: 'C2', focus: 'Near-native command', focusAr: 'تحكم قريب من الأصليين', is: 'Nuance, idiom, style control' },
  ];

  return (
    <>
      <PageHeader
        eyebrow="COURSENO Adults"
        title={pick(locale, 'English that changes what you can do', 'إنجليزي بيغيّر اللي تقدر تعمله')}
        text={pick(
          locale,
          'Not a video library. A structured path from your first sentence to confident professional English — with real exercises, honest feedback and certificates that mean completion.',
          'مش مكتبة فيديوهات. مسار منظم من أول جملة لحد إنجليزي مهني بثقة — بتمارين حقيقية وتغذية راجعة صادقة وشهادات معناها إتمام فعلي.',
        )}
        tone="soft"
      >
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/placement-test" className="btn-primary">{pick(locale, 'Find my level', 'اعرف مستواي')}</Link>
          <Link href="/courses" className="btn-secondary">{pick(locale, 'Browse courses', 'تصفح الدورات')}</Link>
        </div>
      </PageHeader>

      <div className="container-x py-12">
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat value="7" label={pick(locale, 'CEFR levels', 'مستويات CEFR')} hint={pick(locale, 'Pre-A1 through C2', 'من Pre-A1 لـ C2')} />
          <Stat value={`${specialists.length}`} label={pick(locale, 'Specialist courses', 'دورات متخصصة')} hint={pick(locale, 'Careers and real situations', 'وظائف ومواقف حقيقية')} />
          <Stat value="6" label={pick(locale, 'Skill academies', 'أكاديميات مهارات')} hint={pick(locale, 'Grammar, vocab, reading, listening, writing, speaking', 'جرامر ومفردات وقراءة واستماع وكتابة ومحادثة')} />
        </div>

        <section className="mt-14" aria-labelledby="roadmap">
          <h2 id="roadmap" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Your CEFR roadmap', 'خريطة مستوياتك')}</h2>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Each level builds on the one before it. Click a level to open the matching course.', 'كل مستوى بيبني على اللي قبله. اضغط على المستوى تفتح الدورة المطابقة.')}</p>
          <ol className="mt-5 space-y-2">
            {levels.map((l, i) => {
              const course = paths[i];
              return (
                <li key={l.id}>
                  <Link href={course ? `/courses/${course.slug}` : '/courses'} className="card-hover group flex items-center gap-3 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-950 font-display text-[13px] font-extrabold text-white">{l.title}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-bold text-navy-950 group-hover:text-royal-700">{pick(locale, l.focus, l.focusAr)}</p>
                      <p className="truncate text-[11px] text-ink-400">{l.is}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-300 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="mt-14" aria-labelledby="specialists">
          <h2 id="specialists" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'English for real situations', 'إنجليزي لمواقف حقيقية')}</h2>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Focused programs you can take at any CEFR stage.', 'برامج مركزة تقدر تاخدها في أي مرحلة.')}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialists.map((c) => (
              <Link key={c.id} href={`/courses/${c.slug}`} className="card-hover group p-5">
                <span className="text-2xl" aria-hidden>{c.emoji}</span>
                <h3 className="mt-2 text-[14px] font-bold text-navy-950 group-hover:text-royal-700">{pick(locale, c.title, c.titleAr)}</h3>
                <p className="mt-1 text-[12px] leading-5 text-ink-500">{pick(locale, c.tagline, c.taglineAr)}</p>
                <p className="mt-2 flex items-center gap-2 text-[10.5px] font-bold text-ink-400"><Clock className="h-3 w-3" aria-hidden /> {c.hours}h · {c.level.toUpperCase()}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-4 lg:grid-cols-2" aria-labelledby="how">
          <div className="rounded-2xl bg-navy-950 p-6 text-white">
            <h2 id="how" className="font-display text-xl font-extrabold">{pick(locale, 'How a lesson actually works', 'الدرس بيمشي إزاي')}</h2>
            <ol className="mt-4 space-y-2.5">
              {[
                { en: 'Read or listen to the target language', ar: 'اقرأ أو اسمع اللغة المستهدفة' },
                { en: 'Study the rules with Arabic explanations', ar: 'ادرس القواعد بشرح عربي' },
                { en: 'Practise with instant answer validation', ar: 'اتدرب مع تحقق فوري من الإجابات' },
                { en: 'Complete the lesson to earn XP and progress', ar: 'أكمل الدرس لتكسب نقاط وتقدم' },
              ].map((s, i) => (
                <li key={s.en} className="flex items-start gap-2.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 text-[10px] font-extrabold text-sky-300">{i + 1}</span>
                  <span className="text-[12.5px] leading-6 text-white/75">{locale === 'ar' ? s.ar : s.en}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid gap-3">
            {[
              { icon: Languages, t: pick(locale, 'Arabic explanations, not machine translation', 'شرح عربي، مش ترجمة آلية'), d: pick(locale, 'Rules explained in clear English and natural Egyptian Arabic.', 'القواعد بشرح إنجليزي واضح وعربي مصري طبيعي.') },
              { icon: Headphones, t: pick(locale, 'Listening you control', 'استماع تحت سيطرتك'), d: pick(locale, 'Play line by line, adjust the speed, reveal the transcript after.', 'شغّل سطر بسطر، عدّل السرعة، واظهر النص بعد.') },
              { icon: Target, t: pick(locale, 'Honest assessment', 'تقييم صادق'), d: pick(locale, 'No fake AI grading. Rule-based writing checks and scripted conversation feedback.', 'مفيش تصحيح AI وهمي. فحص كتابة بالقواعد وتغذية راجعة من سيناريوهات.') },
            ].map((f) => (
              <div key={f.t} className="card flex items-start gap-3 p-4">
                <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-royal-600" aria-hidden />
                <div>
                  <p className="text-[13px] font-bold text-navy-950">{f.t}</p>
                  <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border border-grape-200 bg-grape-50/40 p-6 text-center sm:flex-row sm:text-start">
          <Coco className="h-20 w-20 shrink-0" mood="happy" />
          <div className="flex-1">
            <h2 className="font-display text-lg font-extrabold text-navy-950">{pick(locale, 'Learning with a child?', 'بتتعلم مع طفل؟')}</h2>
            <p className="text-[12.5px] leading-5 text-ink-500">{pick(locale, `The same account can hold a parent-supervised kids profile with ${kidsUnits.length} units and ${games.length} games.`, `نفس الحساب يقدر يشيل ملف طفل بإشراف ولي الأمر فيه ${kidsUnits.length} وحدة و${games.length} لعبة.`)}</p>
          </div>
          <Link href="/kids" className="btn-secondary shrink-0">{pick(locale, 'Open the Kids world', 'افتح عالم الأطفال')}</Link>
        </div>

        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-400">
            <Sparkles className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'No paid APIs inside. Everything you see is original curriculum content.', 'بدون خدمات مدفوعة. كل اللي شايفه محتوى منهج أصلي.')}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Link href="/register" className="btn-primary">{pick(locale, 'Create a free account', 'اعمل حساب مجاني')}</Link>
            <Link href="/practice" className="btn-secondary">{pick(locale, 'Try the practice hub', 'جرّب مركز التدريب')}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
