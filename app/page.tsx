import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Gamepad2, Headphones, Languages, Mic, PenLine, Sparkles, Star } from 'lucide-react';
import { Coco } from '@/components/brand/Coco';
import { Badge, LevelChip, ProgressBar, SectionHeading } from '@/components/ui';
import { serverLocale, pick } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';
import { adultCourses } from '@/data/courses';
import { STAGES, SUBJECTS } from '@/lib/curriculum';
import { HomeTutor } from '@/components/tutor/HomeTutor';
import { Reveal } from '@/components/ui/Reveal';
import { kidsUnits } from '@/data/kids-units';
import { grammarTopics } from '@/data/grammar';
import { readingMaterials } from '@/data/reading';
import { conversationScenarios } from '@/data/conversations';
import { listeningTracks } from '@/data/listening';
import { writingTasks } from '@/data/writing';
import { allWords } from '@/data/vocabulary';
import { games } from '@/data/games';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'COURSENO — English Learning Academy for Kids and Adults',
  description:
    'Learn English with COURSENO: interactive lessons, CEFR levels Pre-A1 to C2, grammar and vocabulary academies, conversation practice, games for kids and verifiable certificates. Bilingual English & Arabic.',
  path: '/',
});

const LEVELS = [
  { id: 'pre-a1', title: 'Pre-A1', sub: 'Starter', desc: 'First words, first sentences.', descAr: 'أول كلمات وأول جمل.' },
  { id: 'a1', title: 'A1', sub: 'Beginner', desc: 'Introduce yourself, order, shop.', descAr: 'عرّف بنفسك واطلب واتسوق.' },
  { id: 'a2', title: 'A2', sub: 'Elementary', desc: 'Travel, tell stories, daily life.', descAr: 'سافر واحكي وحياة يومية.' },
  { id: 'b1', title: 'B1', sub: 'Intermediate', desc: 'Work, study and independence.', descAr: 'شغل ودراسة واستقلال.' },
  { id: 'b2', title: 'B2', sub: 'Upper Int.', desc: 'Argue, negotiate, read deeply.', descAr: 'ناقش وتفاوض واقرأ بعمق.' },
  { id: 'c1', title: 'C1', sub: 'Advanced', desc: 'Precision, register, analysis.', descAr: 'دقة ومستويات وتحليل.' },
  { id: 'c2', title: 'C2', sub: 'Proficiency', desc: 'Near-native command.', descAr: 'تحكم قريب من الأصليين.' },
];

const FEATURES = [
  { icon: BookOpen, title: 'Grammar Academy', titleAr: 'أكاديمية الجرامر', text: 'Every rule with Arabic explanation, examples, common mistakes and verified exercises.', href: '/practice/grammar' },
  { icon: Languages, title: 'Vocabulary Academy', titleAr: 'أكاديمية المفردات', text: 'Flashcards, spaced repetition and 22 real-world categories.', href: '/practice/vocabulary' },
  { icon: Headphones, title: 'Listening & Pronunciation', titleAr: 'استماع ونطق', text: 'Dialogues, dictation and syllable-by-syllable pronunciation guides.', href: '/practice/listening' },
  { icon: Mic, title: 'Speaking Practice', titleAr: 'تدريب المحادثة', text: 'Branching conversation simulations with coaching feedback — no AI needed.', href: '/practice/conversation' },
  { icon: PenLine, title: 'Writing Academy', titleAr: 'أكاديمية الكتابة', text: 'Emails, essays, reports and CVs with rule-based feedback and model answers.', href: '/practice/writing' },
  { icon: Gamepad2, title: `${games.length} Kids Games`, titleAr: `${games.length} لعبة للأطفال`, text: 'Memory, spelling, sorting, listening — and a speaking game that needs no microphone.', href: '/kids/games' },
];

const STEPS = [
  { n: '01', titleKey: 'home.how1Title', textKey: 'home.how1Text', href: '/placement-test' },
  { n: '02', titleKey: 'home.how2Title', textKey: 'home.how2Text', href: '/courses' },
  { n: '03', titleKey: 'home.how3Title', textKey: 'home.how3Text', href: '/challenges' },
  { n: '04', titleKey: 'home.how4Title', textKey: 'home.how4Text', href: '/verify' },
];

const WHY = [
  { title: 'Bilingual by design', titleAr: 'ثنائي اللغة من الأساس', text: 'Real Arabic explanations — including Egyptian Arabic phrasing — inside every lesson.' },
  { title: 'No paid APIs', titleAr: 'بدون خدمات مدفوعة', text: 'Everything runs on original content, open standards and your browser. No hidden AI bills.' },
  { title: 'Child-safe', titleAr: 'آمن للأطفال', text: 'Parent-supervised profiles, no ads, no public profiles and no chat with strangers.' },
  { title: 'Honest progress', titleAr: 'تقدم حقيقي', text: 'Statistics come from saved activity. Certificates are issued only after 100% completion.' },
  { title: 'Built for real life', titleAr: 'للواقع', text: 'Interviews, customer service, presentations, university seminars and travel.' },
  { title: 'Accessible & fast', titleAr: 'سريع ومتاح للكل', text: 'Keyboard navigation, RTL layouts, reduced-motion support and a light footprint.' },
];

const TESTIMONIALS = [
  { name: 'Sara H.', role: 'Engineering student, Alexandria', roleAr: 'طالبة هندسة، إسكندرية', quote: 'The interview practice felt like the real thing. I finally understood what to say about my experience.', quoteAr: 'تدريب المقابلة كان زي الحقيقي. أخيرًا فهمت إزاي أحكي عن خبرتي.' },
  { name: 'Omar K.', role: 'Parent of two Kids learners', roleAr: 'ولي أمر لطفلين', quote: 'My son asks to play the alphabet game. As a parent I can see exactly what he finished.', quoteAr: 'ابني بيطلب يلعب لعبة الحروف. وأنا كولي أمر بشوف بالظبط خلص إيه.' },
  { name: 'Nour A.', role: 'Customer support team lead', roleAr: 'قائدة فريق دعم', quote: 'The conversation simulations are surprisingly good for training new agents.', quoteAr: 'محاكاة المحادثات مفيدة جدًا لتدريب الموظفين الجدد.' },
];

const FAQS = [
  {
    q: 'Do I need to pay to use COURSENO?',
    qAr: 'هل لازم أدفع عشان أستخدم كورسينو؟',
    a: 'No. Core learning — lessons, exercises, games, the placement test and your progress — is free while COURSENO is in public beta. Premium plans are planned but not required.',
    aAr: 'لا. التعلم الأساسي — الدروس والتمارين والألعاب واختبار المستوى وتقدمك — مجاني في مرحلة البيتا. خطط الاشتراك مخطط لها بس مش مطلوبة.',
  },
  {
    q: 'Is my child’s data safe?',
    qAr: 'بيانات طفلي آمنة؟',
    a: 'Children’s profiles are created and supervised by a parent account. There are no ads, no public profiles, no direct messaging and children never appear on leaderboards.',
    aAr: 'ملفات الأطفال بتتنشأ ويتابعها حساب ولي أمر. مفيش إعلانات ولا ملفات عامة ولا رسائل، والأطفال مش بيظهروا في المتصدرين.',
  },
  {
    q: 'How is my level determined?',
    qAr: 'مستوايا بيتحدد إزاي؟',
    a: 'The placement test scores 30 questions across grammar, vocabulary, reading and listening with weighted difficulty. It gives an estimated CEFR level — we clearly state that speaking and writing need a teacher assessment.',
    aAr: 'اختبار المستوى بيصحح ٣٠ سؤال في الجرامر والمفردات والقراءة والاستماع بأوزان صعوبة. النتيجة تقدير لمستوى CEFR، وإحنا بنوضح إن المحادثة والكتابة محتاجين تقييم مدرّس.',
  },
  {
    q: 'Do the lessons use AI?',
    qAr: 'الدروس بتستخدم AI؟',
    a: 'No. COURSENO is built on original curriculum, rule-based feedback and predefined scenarios. No AI API is required and none is pretended to exist.',
    aAr: 'لا. كورسينو مبني على منهج أصلي وتغذية راجعة بالقواعد وسيناريوهات جاهزة. مفيش API ذكاء اصطناعي مطلوب ومفيش ادعاء بوجوده.',
  },
  {
    q: 'Can I get a certificate?',
    qAr: 'أقدر أخد شهادة؟',
    a: 'Yes — when you genuinely complete 100% of a course’s lessons. Every certificate has a unique ID and a public verification page.',
    aAr: 'أيوة — لما تكمّل ١٠٠٪ من دروس الدورة فعليًا. كل شهادة ليها رقم فريد وصفحة تحقق عامة.',
  },
  {
    q: 'Does it work in Arabic?',
    qAr: 'بيشتغل بالعربي؟',
    a: 'The whole interface switches between English (LTR) and Arabic (RTL) and your preference is remembered. Lessons include Arabic explanations throughout.',
    aAr: 'الواجهة كلها بتتبدل بين إنجليزي (LTR) وعربي (RTL) واختيارك بيتحفظ. الدروس فيها شرح عربي.',
  },
];

export default async function HomePage() {
  const locale = await serverLocale();
  const t = (k: string, p?: Record<string, string | number>) => translate(locale, k, p);

  const popular = adultCourses.filter((c) => c.featured).slice(0, 4);
  const featuredLessons = [
    { href: '/practice/grammar/present-perfect', title: 'Present Perfect', titleAr: 'المضارع التام', level: 'b1', meta: `${grammarTopics.find((g) => g.slug === 'present-perfect')?.exercises.questions.length ?? 6} exercises`, kind: 'Grammar' },
    { href: '/practice/conversation/job-interview', title: 'Job Interview', titleAr: 'مقابلة عمل', level: 'b1', meta: `${conversationScenarios.find((c) => c.slug === 'job-interview')?.turns.length ?? 3} branching turns`, kind: 'Conversation' },
    { href: '/stories/how-solar-panels-work', title: 'How Solar Panels Work', titleAr: 'الألواح الشمسية', level: 'b1', meta: 'Science reading', kind: 'Reading' },
    { href: '/practice/listening/customer-service-call', title: 'Customer Service Call', titleAr: 'مكالمة خدمة عملاء', level: 'b1', meta: 'Dialogue + questions', kind: 'Listening' },
  ];

  const stats = [
    { value: grammarTopics.length, label: 'Grammar topics', labelAr: 'درس جرامر' },
    { value: allWords.length, label: 'Dictionary words', labelAr: 'كلمة في القاموس' },
    { value: readingMaterials.length, label: 'Reading texts', labelAr: 'نص قراءة' },
    { value: kidsUnits.length, label: 'Kids units', labelAr: 'وحدة أطفال' },
    { value: games.length, label: 'Playable games', labelAr: 'لعبة قابلة للعب' },
    { value: conversationScenarios.length + listeningTracks.length + writingTasks.length, label: 'Practice activities', labelAr: 'نشاط تدريبي' },
  ];

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-ink-200/70 bg-navy-950">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(60%_60%_at_80%_10%,#1d4ed8_0%,transparent_60%),radial-gradient(50%_50%_at_10%_90%,#0e7490_0%,transparent_60%)]" aria-hidden />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.02fr_1fr] lg:py-24">
          <div className="animate-pop">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11.5px] font-bold text-white/85">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {pick(locale, 'Primary to secondary — every subject, free', 'من الابتدائي للثانوي — كل المواد، مجانًا')}
            </span>
            <h1 className="mt-6 font-display text-[36px] font-extrabold leading-[1.08] tracking-tight text-white sm:text-[48px] lg:text-[58px]">
              {pick(locale, 'Understand the lesson. Not just read it.', 'افهم الدرس. مش تقراه وخلاص.')}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-white/70 sm:text-[17px] sm:leading-8">
              {pick(
                locale,
                'Arabic, maths, science and English for every grade — each lesson explained step by step, with a teacher that answers your questions whenever you ask.',
                'عربي ورياضيات وعلوم وإنجليزي لكل الصفوف — كل درس مشروح خطوة بخطوة، ومدرس يجاوب على أسئلتك في أي وقت.',
              )}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-extrabold text-navy-950 shadow-lg shadow-black/20 transition hover:bg-royal-50"
              >
                {pick(locale, 'Start with your grade', 'ابدأ من صفك')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 text-[14px] font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                {pick(locale, 'English courses', 'كورسات الإنجليزي')}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-semibold text-white/70">
              {[
                pick(locale, 'Free, no card', 'مجاني بدون بطاقة'),
                pick(locale, 'Arabic and English', 'عربي وإنجليزي'),
                pick(locale, 'AI teacher in every lesson', 'مدرس ذكي في كل درس'),
              ].map((label) => (
                <li key={label} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-mint-400" aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>

          {/* The product, shown as itself: a lesson and the teacher answering. */}
          <div className="relative">
            <div className="rounded-3xl border border-white/15 bg-white/95 p-4 shadow-2xl backdrop-blur sm:p-5">
              <div className="flex items-center justify-between text-[11px] font-bold text-ink-500">
                <span>{pick(locale, 'Grade 1 · Maths', 'الأول الابتدائي · رياضيات')}</span>
                <span className="rounded-full bg-mint-50 px-2 py-0.5 text-mint-700">{pick(locale, 'Lesson 1 of 3', 'درس ١ من ٣')}</span>
              </div>
              <p className="mt-2 font-display text-[17px] font-extrabold text-navy-950">
                {pick(locale, 'Place value: tens and units', 'القيمة المكانية: العشرات والآحاد')}
              </p>
              <p className="mt-1 text-[12px] leading-6 text-ink-500">
                {pick(locale, 'Fourteen is one full ten and four extra ones.', 'أربعتاشر يعني عشرة كاملة وأربعة زيادة.')}
              </p>
              <div className="mt-4 space-y-2.5">
                <div className="ms-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-royal-600 px-3 py-2 text-[12px] leading-6 text-white">
                  {pick(locale, 'Why is the 1 before the 4?', 'ليه الواحد قبل الأربعة؟')}
                </div>
                <div className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-ink-50 px-3 py-2 text-[12px] leading-6 text-navy-900">
                  {pick(
                    locale,
                    'Because that digit counts tens, not ones. So in 17, what does the 1 stand for?',
                    'لأن الرقم ده بيعدّ عشرات مش آحاد. طيب في سبعتاشر، الواحد معناه إيه؟',
                  )}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-ink-200 px-3 py-2">
                <span className="text-[11.5px] text-ink-400">{pick(locale, 'Ask anything about this lesson…', 'اسأل أي حاجة في الدرس ده…')}</span>
                <span className="ms-auto grid h-7 w-7 place-items-center rounded-lg bg-navy-950 text-white">
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCHOOL CURRICULUM ────────────────────────────────── */}
      <section className="scroll-mt-24 border-b border-ink-200/70 bg-ink-50/60 pb-14 pt-16 sm:pt-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading
              eyebrow={pick(locale, 'School curriculum', 'المناهج الدراسية')}
              title={pick(locale, 'All stages, all subjects, with an AI teacher', 'كل المراحل وكل المواد، مع مدرس ذكي')}
              text={pick(
                locale,
                'Primary, preparatory and secondary: Arabic, maths, science and English. Every lesson ends with a teacher that explains it again, step by step.',
                'ابتدائي وإعدادي وثانوي: عربي ورياضيات وعلوم وإنجليزي. كل درس في آخره مدرس يشرحه تاني خطوة بخطوة.',
              )}
            />
            <Link href="/curriculum" className="btn-secondary">
              {pick(locale, 'Browse the curriculum', 'اتفرج على المناهج')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
          <Reveal className="mt-8 grid gap-4 sm:grid-cols-3">
            {STAGES.map((stage) => (
              <Link key={stage.id} href={`/curriculum/${stage.id}`} className="card-hover group flex flex-col p-6">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-royal-700">
                  {pick(locale, stage.name, stage.nameAr)}
                </span>
                <span className="mt-2 text-[13.5px] font-bold text-navy-950 group-hover:text-royal-700">
                  {stage.grades.map((g) => pick(locale, g.label, g.labelAr)).slice(0, 3).join(' · ')}
                  {stage.grades.length > 3 ? ' …' : ''}
                </span>
                <span className="mt-3 flex flex-wrap gap-1.5">
                  {SUBJECTS.map((sub) => (
                    <span key={sub.id} className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold ${sub.tint}`}>
                      {pick(locale, sub.name, sub.nameAr)}
                    </span>
                  ))}
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <HomeTutor />

      {/* ── JOURNEY ──────────────────────────────────────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow={t('nav.learn')} title={t('home.journey')} text={t('home.journeyText')} center />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Kids card */}
            <Link href="/kids" className="group relative overflow-hidden rounded-4xl border-4 border-sun-200 bg-gradient-to-br from-sun-50 via-white to-mint-50 p-7 shadow-kids transition hover:-translate-y-1 sm:p-9">
              <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-sun-200/50 blur-2xl" aria-hidden />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge tone="sun">{t('home.kidsAge')}</Badge>
                  <h3 className="mt-3 font-kids text-3xl font-extrabold text-navy-950 sm:text-4xl">{t('home.kidsTitle')}</h3>
                </div>
                <Coco className="h-24 w-24 shrink-0" mood="cheer" />
              </div>
              <p className="mt-3 max-w-md text-[14.5px] leading-7 text-ink-600">{t('home.kidsText')}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {['🔤 Alphabet', '🎮 Games', '⭐ Stars', '📖 Stories', '🎧 Listening'].map((x) => (
                  <span key={x} className="rounded-full border border-sun-200 bg-white px-3 py-1 text-[11.5px] font-bold text-sun-900">{x}</span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 rounded-2xl bg-coral-500 px-5 py-3 text-sm font-extrabold text-white shadow-pop transition group-hover:bg-coral-600">
                {t('home.kidsCta')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </span>
            </Link>

            {/* Adults card */}
            <Link href="/adults" className="group relative overflow-hidden rounded-4xl border border-navy-200 bg-navy-950 p-7 shadow-lift transition hover:-translate-y-1 sm:p-9">
              <div className="pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.8) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
              <div className="pointer-events-none absolute -end-16 -top-16 h-52 w-52 rounded-full bg-royal-600/30 blur-3xl" aria-hidden />
              <div className="relative">
                <Badge tone="royal" className="!bg-white/10 !text-sky-200">{t('home.adultsTarget')}</Badge>
                <h3 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{t('home.adultsTitle')}</h3>
                <p className="mt-3 max-w-md text-[14.5px] leading-7 text-white/70">{t('home.adultsText')}</p>
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {['pre-a1', 'a1', 'a2', 'b1'].map((l) => (
                    <div key={l} className="rounded-xl border border-white/10 bg-white/[0.06] px-2 py-2 text-center">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-sky-300">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {['b2', 'c1', 'c2'].map((l) => (
                    <div key={l} className="rounded-xl border border-white/10 bg-white/[0.06] px-2 py-2 text-center">
                      <p className="text-[11px] font-extrabold uppercase tracking-wide text-mint-300">{l}</p>
                    </div>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-navy-950 transition group-hover:bg-sky-100">
                  {t('home.adultsCta')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── POPULAR COURSES ──────────────────────────────────── */}
      <section className="section border-y border-ink-200/70 bg-ink-50/60">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('nav.courses')} title={t('home.popular')} text={t('home.popularText')} />
            <Link href="/courses" className="btn-secondary">
              {t('home.viewAllCourses')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((c) => (
              <Link key={c.id} href={`/courses/${c.slug}`} className="card-hover group flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-50 text-2xl" aria-hidden>{c.emoji}</span>
                  <LevelChip level={c.level} locale={locale} />
                </div>
                <h3 className="mt-4 text-[15.5px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, c.title, c.titleAr)}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-[12.5px] leading-6 text-ink-500">{pick(locale, c.tagline, c.taglineAr)}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-ink-100 pt-3 text-[11.5px] font-semibold text-ink-500">
                  <span>{c.modules.length} {locale === 'ar' ? 'وحدات' : 'modules'}</span>
                  <span aria-hidden>·</span>
                  <span>{c.hours}h</span>
                  <span aria-hidden>·</span>
                  <span className="text-mint-700">{t('common.free')}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEVELS ───────────────────────────────────────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="CEFR" title={t('home.levelsTitle')} text={t('home.levelsText')} center />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LEVELS.map((l, i) => (
              <Link
                key={l.id}
                href={`/levels/${l.id}`}
                className={`group relative overflow-hidden rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lift ${i === 6 ? 'border-coral-200 bg-coral-50/50' : 'border-ink-200 bg-white'}`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-navy-950">{l.title}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-ink-400">{l.sub}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-ink-600">{pick(locale, l.desc, l.descAr)}</p>
                <div className="mt-4 flex items-center justify-between">
                  <ProgressBar value={(i + 1) * 14} className="!h-1.5 w-24" tone={i > 3 ? 'grape' : 'royal'} />
                  <ArrowRight className="h-3.5 w-3.5 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
                </div>
              </Link>
            ))}
            <Link href="/placement-test" className="group flex flex-col justify-between rounded-2xl bg-navy-950 p-5 text-white transition hover:-translate-y-0.5 hover:shadow-lift">
              <div>
                <Star className="h-5 w-5 text-sun-300" aria-hidden />
                <p className="mt-2 font-display text-[15px] font-extrabold">{locale === 'ar' ? 'مش متأكد من مستواك؟' : 'Not sure of your level?'}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-sky-300">
                {t('home.takeTest')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section className="section border-y border-ink-200/70 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow={t('nav.practiceHub')} title={t('home.featuresTitle')} text={t('home.featuresText')} center />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <Link key={f.href} href={f.href} className="card-hover group p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-50 text-royal-600 transition group-hover:bg-royal-600 group-hover:text-white">
                  <f.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-[14.5px] font-bold text-navy-950">{pick(locale, f.title, f.titleAr)}</h3>
                <p className="mt-1.5 text-[12.5px] leading-6 text-ink-500">{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="section bg-navy-950 text-white">
        <div className="container-x">
          <SectionHeading eyebrow={t('brand.sloganShort')} title={t('home.howTitle')} center className="text-white [&_h2]:text-white [&_p]:text-white/60" />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <span className="font-display text-[13px] font-extrabold tracking-widest text-sky-300">{s.n}</span>
                <h3 className="mt-2 text-[15px] font-bold text-white">{t(s.titleKey)}</h3>
                <p className="mt-1.5 text-[12.5px] leading-6 text-white/60">{t(s.textKey)}</p>
                <Link href={s.href} className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-sun-300 hover:text-sun-200">
                  {locale === 'ar' ? 'ابدأ' : 'Open'} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── WHY ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow={t('nav.about')} title={t('home.whyTitle')} center />
          <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w) => (
              <div key={w.title} className="flex gap-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint-100 text-mint-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-navy-950">{pick(locale, w.title, w.titleAr)}</h3>
                  <p className="mt-1 text-[12.5px] leading-6 text-ink-500">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────── */}
      <section className="border-y border-ink-200/70 bg-ink-50/60 py-14">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionHeading eyebrow="Curriculum" title={t('home.statsTitle')} />
            <p className="max-w-md text-[11.5px] leading-5 text-ink-400">{t('home.statsNote')}</p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-ink-200 bg-white p-4 text-center">
                <dd className="font-display text-2xl font-extrabold text-navy-950">{s.value}</dd>
                <dt className="mt-1 text-[11px] font-semibold leading-4 text-ink-500">{pick(locale, s.label, s.labelAr)}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── FEATURED LESSONS ─────────────────────────────────── */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Open access" title={t('home.featured')} text={t('home.featuredText')} />
            <Link href="/practice" className="btn-secondary">
              {t('nav.practiceHub')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredLessons.map((f) => (
              <Link key={f.href} href={f.href} className="card-hover group flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="badge bg-ink-100 text-ink-600">{f.kind}</span>
                  <LevelChip level={f.level} locale={locale} />
                </div>
                <h3 className="mt-4 text-[15px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, f.title, f.titleAr)}</h3>
                <p className="mt-1.5 flex-1 text-[12px] text-ink-400">{f.meta}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-600">
                  {locale === 'ar' ? 'افتح الدرس' : 'Open lesson'} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="section border-y border-ink-200/70 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Voices" title={t('home.testimonials')} center />
          <p className="mx-auto mt-3 max-w-xl rounded-xl bg-sun-50 px-4 py-2 text-center text-[11.5px] font-medium leading-5 text-sun-900">
            {t('home.testimonialsNote')}
          </p>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((r) => (
              <figure key={r.name} className="card p-5">
                <div className="flex gap-0.5 text-sun-400" aria-label="Sample rating">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-3 text-[13.5px] leading-7 text-ink-700">“{pick(locale, r.quote, r.quoteAr)}”</blockquote>
                <figcaption className="mt-4 border-t border-ink-100 pt-3">
                  <p className="text-[12.5px] font-bold text-navy-900">{r.name}</p>
                  <p className="text-[11px] text-ink-400">{pick(locale, r.role, r.roleAr)} · {locale === 'ar' ? 'تقييم نموذجي' : 'Sample review'}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={t('home.faq')} text={t('home.faqText')} />
            <Link href="/faq" className="btn-secondary mt-6">
              {locale === 'ar' ? 'كل الأسئلة' : 'All questions'}
            </Link>
          </div>
          <div className="space-y-2.5">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-ink-200 bg-white p-4 open:border-royal-200 open:bg-royal-50/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[13.5px] font-bold text-navy-950 marker:hidden">
                  {pick(locale, f.q, f.qAr)}
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-100 text-ink-500 transition group-open:rotate-45 group-open:bg-royal-600 group-open:text-white" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-2.5 text-[12.5px] leading-6 text-ink-600">{pick(locale, f.a, f.aAr)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="pb-16 pt-4 sm:pb-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-royal-700 via-royal-800 to-navy-950 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -start-20 -top-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -bottom-24 -end-16 h-72 w-72 rounded-full bg-grape-500/20 blur-3xl" aria-hidden />
            <Coco className="mx-auto h-20 w-20" mood="cheer" />
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">{t('home.ctaTitle')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-[14px] leading-7 text-white/70">{t('home.ctaText')}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href="/register" className="btn-sun !px-6 !py-3.5 !text-[15px]">
                {t('home.startLearning')}
              </Link>
              <Link href="/placement-test" className="btn !border !border-white/20 !bg-white/10 !px-6 !py-3.5 !text-[15px] !text-white hover:!bg-white/15">
                {t('home.takeTest')}
              </Link>
            </div>
            <p className="mt-6 text-[11.5px] font-medium text-white/50">“{t('brand.slogan')}”</p>
          </div>
        </div>
      </section>
    </>
  );
}
