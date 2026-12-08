import Link from 'next/link';
import { CheckCircle2, Minus, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { adultCourses, courses } from '@/data/courses';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';

/**
 * Live counts. Pricing used to hard-code "15 specialist courses" while /adults
 * rendered 9 from the same database — the two pages now read the curriculum.
 */
const PATH_SLUGS = /^(pre-a1-starter|a1-beginner|a2-elementary|b1-intermediate|b2-upper-intermediate|c1-advanced|c2-proficiency)$/;
const SPECIALIST_COUNT = adultCourses.filter((c) => !PATH_SLUGS.test(c.slug)).length;
const KIDS_UNIT_COUNT = kidsUnits.length;
const GAMES_COUNT = games.length;
const COURSE_COUNT = courses.length;

export const metadata = pageMeta({
  title: 'Pricing — Free During Public Beta',
  description: 'COURSENO is free during public beta: all lessons, practice academies, kids games and certificates. See exactly what is free now and what a future paid plan would add.',
  path: '/pricing',
});

const INCLUDED = [
  { en: 'All adult CEFR courses (Pre-A1 → C2)', ar: 'كل دورات CEFR للكبار (Pre-A1 → C2)' },
  { en: `All ${SPECIALIST_COUNT} specialist courses`, ar: `كل الدورات المتخصصة (${SPECIALIST_COUNT})` },
  { en: 'Grammar, vocabulary, reading, listening, writing, speaking & pronunciation academies', ar: 'أكاديميات الجرامر والمفردات والقراءة والاستماع والكتابة والمحادثة والنطق' },
  { en: `${KIDS_UNIT_COUNT} kids units and ${GAMES_COUNT} games with COCO`, ar: `${KIDS_UNIT_COUNT} وحدة أطفال و${GAMES_COUNT} لعبة مع كوكو` },
  { en: `The full ${COURSE_COUNT}-course catalogue`, ar: `الكتالوج الكامل (${COURSE_COUNT} دورة)` },
  { en: 'Placement test with real scoring', ar: 'اختبار تحديد مستوى بتصحيح حقيقي' },
  { en: 'XP, streaks, badges and daily missions', ar: 'نقاط وسلاسل وأوسمة ومهام يومية' },
  { en: 'Certificates with PDF download and public verification', ar: 'شهادات مع تحميل PDF وتحقق عام' },
  { en: 'Parent dashboard with weekly goals', ar: 'لوحة ولي الأمر بأهداف أسبوعية' },
  { en: 'Bilingual English + Arabic interface and explanations', ar: 'واجهة وشرح ثنائي اللغة إنجليزي + عربي' },
];

const PLANNED = [
  { en: 'Live speaking sessions with a teacher', ar: 'جلسات محادثة مباشرة مع مدرّس' },
  { en: 'Human feedback on writing assignments', ar: 'تغذية راجعة بشرية على واجبات الكتابة' },
  { en: 'Group classes and cohort scheduling', ar: 'فصول جماعية وجدولة دفعات' },
  { en: 'School and company dashboards', ar: 'لوحات تحكم للمدارس والشركات' },
];

export default async function PricingPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title={pick(locale, 'Free while we are in public beta', 'مجاني وإحنا في البيتا العامة')}
        text={pick(
          locale,
          'No credit card, no trial countdown, no feature locked behind a paywall during beta. Here is exactly what you get and what a future paid plan would add.',
          'بدون بطاقة بنكية ولا عداد تجربة ولا ميزة مقفولة ورا الدفع في البيتا. دي بالظبط اللي بتاخده واللي الباقة المدفوعة المستقبلية هتضيفه.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="relative rounded-3xl border-2 border-royal-500 bg-white p-6 shadow-lift sm:p-8">
            <span className="absolute -top-3 start-6 rounded-full bg-royal-600 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
              {pick(locale, 'Available today', 'متاح النهارده')}
            </span>
            <h2 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Beta access', 'دخول البيتا')}</h2>
            <p className="mt-1 text-[12.5px] text-ink-500">{pick(locale, 'Everything learning-related, free.', 'كل حاجة متعلقة بالتعلم، مجانًا.')}</p>
            <p className="mt-4 flex items-end gap-1">
              <span className="font-display text-5xl font-extrabold tracking-tight text-navy-950">0</span>
              <span className="mb-1.5 text-[13px] font-bold text-ink-400">EGP / {pick(locale, 'month', 'شهر')}</span>
            </p>
            <ul className="mt-5 space-y-2">
              {INCLUDED.map((f) => (
                <li key={f.en} className="flex items-start gap-2 text-[12.5px] leading-5 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" aria-hidden /> {locale === 'ar' ? f.ar : f.en}
                </li>
              ))}
            </ul>
            <Link href="/register" className="btn-primary mt-6 w-full !py-3">{pick(locale, 'Create a free account', 'اعمل حساب مجاني')}</Link>
            <p className="mt-2 text-center text-[10px] text-ink-400">{pick(locale, 'No card. No trial countdown. Cancel nothing.', 'بدون بطاقة. بدون عداد تجربة. مفيش حاجة تلغيها.')}</p>
          </article>

          <article className="rounded-3xl border border-ink-200 bg-white p-6 sm:p-8">
            <span className="inline-flex items-center gap-1 rounded-full bg-sun-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sun-900">
              <Sparkles className="h-3 w-3" aria-hidden /> {pick(locale, 'Planned — not available', 'مخطط — غير متاح')}
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Human-supported plan', 'باقة بدعم بشري')}</h2>
            <p className="mt-1 text-[12.5px] text-ink-500">{pick(locale, 'What we would charge for when there are teachers behind the screen.', 'اللي هنحتاج نتحاسب عليه لما يبقى في مدرسين حقيقيين ورا الشاشة.')}</p>
            <p className="mt-4 flex items-end gap-1">
              <span className="font-display text-3xl font-extrabold tracking-tight text-ink-300">—</span>
              <span className="mb-1 text-[11px] font-bold text-ink-400">{pick(locale, 'price not set', 'السعر غير محدد')}</span>
            </p>
            <ul className="mt-5 space-y-2">
              {PLANNED.map((f) => (
                <li key={f.en} className="flex items-start gap-2 text-[12.5px] leading-5 text-ink-500">
                  <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink-300" aria-hidden /> {locale === 'ar' ? f.ar : f.en}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-ink-50 p-3 text-[11px] leading-5 text-ink-500">
              {pick(
                locale,
                'We are not selling this yet. It is listed so you know what the free tier does NOT include — no surprises later.',
                'إحنا مابنبيعش ده لسه. مكتوب عشان تعرف اللي الباقة المجانية مابتحتويش عليه — مفيش مفاجآت بعدين.',
              )}
            </div>
          </article>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { t: pick(locale, 'No hidden AI costs', 'بدون تكاليف AI مخفية'), d: pick(locale, 'We do not call paid APIs per lesson, so there is nothing to pass on to you.', 'مابنستخدمش خدمات مدفوعة لكل درس، فمفيش تكلفة نمررها لك.') },
            { t: pick(locale, 'Your data is yours', 'بياناتك بتاعتك'), d: pick(locale, 'Export on request. Local demo mode stores everything on your own server.', 'تصدير عند الطلب. وضع الديمو المحلي بيخزن كل حاجة على سيرفرك.') },
            { t: pick(locale, 'Honest limits', 'حدود صادقة'), d: pick(locale, 'Speaking and writing quality need humans. When that changes, this page will too.', 'جودة المحادثة والكتابة محتاجة بشر. لما ده يتغير، الصفحة دي هتتغير.') },
          ].map((x) => (
            <div key={x.t} className="card p-4">
              <p className="text-[13px] font-bold text-navy-950">{x.t}</p>
              <p className="mt-1 text-[11.5px] leading-5 text-ink-500">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-navy-950 p-6 text-white">
          <p className="text-[13px] font-semibold">{pick(locale, 'Questions about pricing?', 'أسئلة عن الأسعار؟')}</p>
          <Link href="/faq" className="text-[12px] font-bold text-sky-300 hover:underline">{pick(locale, 'Read the FAQ', 'اقرأ الأسئلة الشائعة')}</Link>
          <Link href="/contact" className="btn-sun !py-2 !text-[12px]">{pick(locale, 'Contact us', 'كلمنا')}</Link>
        </div>
      </div>
    </>
  );
}
