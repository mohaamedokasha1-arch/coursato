import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Code2, Globe2, Heart, Languages, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { Coco } from '@/components/brand/Coco';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'About COURSENO — An Honest English Academy',
  description: 'Why COURSENO exists: bilingual English learning for Arabic speakers, original curriculum, no paid APIs, no fake AI, and a fair price.',
  path: '/about',
});

const PRINCIPLES = [
  { icon: Languages, en: 'Arabic explanations that sound human', ar: 'شرح عربي طبيعي', dEn: 'Every grammar rule is explained in clear English and again in natural Egyptian Arabic. Not machine translation — written by people.', dAr: 'كل قاعدة جرامر مشروحة بإنجليزي واضح وبعدين عربي مصري طبيعي. مش ترجمة آلية — مكتوبة بإيدين.' },
  { icon: ShieldCheck, en: 'Zero paid APIs', ar: 'بدون خدمات مدفوعة', dEn: 'Pronunciation uses the browser’s own speech synthesis. Writing feedback is rule-based. Nothing charges you per word behind the scenes.', dAr: 'النطق بيستخدم محرك الصوت في المتصفح. تقييم الكتابة بالقواعد. مفيش حاجة بتتحاسبك لكل كلمة في الخلف.' },
  { icon: CheckCircle2, en: 'No fake intelligence', ar: 'بدون ذكاء اصطناعي وهمي', dEn: 'If our tools cannot assess something honestly — like essay quality or pronunciation — we say so on the page instead of inventing a score.', dAr: 'لو أدواتنا مش قادرة تقيّم حاجة بصدق — زي جودة المقال أو النطق — بنقول ده في الصفحة بدل ما نخترع درجة.' },
  { icon: BookOpen, en: 'Real completion, real certificates', ar: 'إتمام حقيقي وشهادات حقيقية', dEn: 'A certificate is issued only when the server counts every lesson in the course as complete. Each one has a public verification ID.', dAr: 'الشهادة بتتصدر لما السيرفر يعد كل دروس الدورة مكتملة. كل واحدة ليها رقم تحقق عام.' },
  { icon: Heart, en: 'Kid-safe by design', ar: 'آمن للأطفال بالتصميم', dEn: 'Kids’ profiles are created by a guardian, have no public presence, no chat and no ads. COCO the owl guides the experience.', dAr: 'ملفات الأطفال بتتعمل من ولي الأمر، بدون ظهور عام أو شات أو إعلانات. كوكو البومة بترشد التجربة.' },
  { icon: Globe2, en: 'Built in Egypt, for the region', ar: 'اتبنى في مصر، للمنطقة', dEn: 'Content is written for Arabic-speaking learners in Egypt and beyond — the real situations, the real accents you hear in interviews, offices and airports.', dAr: 'المحتوى مكتوب لمتعلمين عرب في مصر وخارجها — المواقف الحقيقية واللهجات اللي بتسمعها في المقابلات والمكاتب والمطارات.' },
];

const NUMBERS = [
  { v: '32', lEn: 'grammar topics', lAr: 'موضوع جرامر' },
  { v: '22', lEn: 'vocabulary categories', lAr: 'تصنيف مفردات' },
  { v: '25', lEn: 'kids units', lAr: 'وحدة أطفال' },
  { v: '15', lEn: 'playable games', lAr: 'لعبة قابلة للعب' },
  { v: '12', lEn: 'conversation scenarios', lAr: 'سيناريو محادثة' },
  { v: '11', lEn: 'reading texts', lAr: 'نص قراءة' },
  { v: '11', lEn: 'writing workshops', lAr: 'ورشة كتابة' },
  { v: '17', lEn: 'courses', lAr: 'دورة' },
];

export default async function AboutPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title={pick(locale, 'We built the academy we wished existed', 'بنينا الأكاديمية اللي كنا نفسها توجد')}
        text={pick(
          locale,
          'COURSENO started from a frustrating truth: most English apps are either entertainment or a paywall. We wanted a place where the curriculum is serious, the explanations are in our own dialect, and nobody sells you a fake AI score.',
          'كورسينو بدأت من حقيقة محبطة: معظم تطبيقات الإنجليزي يا ترفيه يا بيزنس. إحنا كنا عايزين مكان المنهج فيه جدي، والشرح بلغتنا، ومحدش بيبيعك درجة AI وهمية.',
        )}
        tone="soft"
      />

      <div className="container-x py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'What was missing?', 'كان ناقص إيه؟')}</h2>
            <p className="text-[14px] leading-8 text-ink-600">
              {pick(
                locale,
                'Three things. First, structure: a real path from absolutely zero to professional fluency, not 400 disconnected videos. Second, bilingual clarity: rules explained in English and then again in Arabic that sounds like a person from Cairo, not a translator. Third, honesty about what technology can and cannot do.',
                'تلات حاجات. أولًا التنظيم: مسار حقيقي من الصفر للطلاقة المهنية، مش ٤٠٠ فيديو متفرق. تانيًا الوضوح ثنائي اللغة: القاعدة بالإنجليزي وبعدين بعربي يشبه بني آدم من القاهرة مش مترجم. تالتًا الصدق في اللي التكنولوجيا بتعمله واللي مابتعملوش.',
              )}
            </p>
            <p className="text-[14px] leading-8 text-ink-600">
              {pick(
                locale,
                'So we wrote the curriculum ourselves: 32 grammar topics, 22 vocabulary categories, 25 kids units, 17 courses. We built a real exercise engine that checks answers rather than pretending. And we wired every page so a lesson you open actually teaches something.',
                'فكتبنا المنهج بنفسنا: ٣٢ موضوع جرامر و٢٢ تصنيف مفردات و٢٥ وحدة أطفال و١٧ دورة. بنينا محرك تمارين حقيقي بيعمل تصحيح بدل ما يدّعي. وربطنا كل صفحة بحيث الدرس اللي بتفتحه فعلًا بيعلم حاجة.',
              )}
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {NUMBERS.map((n) => (
                <div key={n.lEn} className="rounded-xl border border-ink-200 bg-white p-3 text-center">
                  <p className="font-display text-xl font-extrabold text-navy-950">{n.v}</p>
                  <p className="text-[10px] font-semibold text-ink-400">{locale === 'ar' ? n.lAr : n.lEn}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-grape-200 bg-gradient-to-br from-grape-50 to-white p-6 text-center">
            <Coco className="mx-auto h-32 w-32" mood="happy" />
            <p className="mt-3 font-display text-lg font-extrabold text-grape-700">{pick(locale, 'Meet COCO', 'اتعرف على كوكو')}</p>
            <p className="mt-1 text-[12px] leading-5 text-ink-500">{pick(locale, 'The owl who guides children through words, games and stories. Patient, never condescending, always celebrates with stars.', 'البومة اللي بترشد الأطفال في الكلمات والألعاب والقصص. صبورة، ومابتتكلمش بعلو، ودايمًا بتحتفل بالنجوم.')}</p>
            <Link href="/kids" className="btn-kids mt-4 !py-2 !text-[12px]">{pick(locale, 'Visit CoCo’s world', 'زور عالم كوكو')}</Link>
          </div>
        </div>

        <section className="mt-14" aria-labelledby="principles">
          <h2 id="principles" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Six principles we do not break', 'ستة مبادئ مابنكسرهاش')}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <article key={p.en} className="card p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-50 text-royal-600"><p.icon className="h-5 w-5" aria-hidden /></span>
                <h3 className="mt-3 text-[14px] font-bold text-navy-950">{pick(locale, p.en, p.ar)}</h3>
                <p className="mt-1.5 text-[12px] leading-6 text-ink-500">{pick(locale, p.dEn, p.dAr)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-4 lg:grid-cols-2" aria-labelledby="build">
          <div className="rounded-2xl bg-navy-950 p-6 text-white">
            <h2 id="build" className="flex items-center gap-2 font-display text-lg font-extrabold"><Code2 className="h-5 w-5 text-sky-300" aria-hidden /> {pick(locale, 'How it is built', 'اتبنت إزاي')}</h2>
            <ul className="mt-3 space-y-2 text-[12.5px] leading-6 text-white/70">
              <li>• {pick(locale, 'Next.js App Router, React and TypeScript, self-hosted fonts.', 'Next.js App Router وReact وTypeScript وخطوط مستضافة ذاتيًا.')}</li>
              <li>• {pick(locale, 'Local JSON demo database out of the box; optional Supabase Postgres with row-level security.', 'قاعدة بيانات JSON محلية جاهزة؛ وSupabase اختياري بـ Row Level Security.')}</li>
              <li>• {pick(locale, 'Passwords stored as scrypt hashes, sessions signed with HMAC-SHA256.', 'كلمات السر مخزنة كـ scrypt، والجلسات موقعة بـ HMAC-SHA256.')}</li>
              <li>• {pick(locale, 'Full RTL support, keyboard navigation and reduced-motion respect.', 'دعم RTL كامل وتنقل بالكيبورد واحترام تقليل الحركة.')}</li>
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-lg font-extrabold text-navy-950">{pick(locale, 'Ways to get involved', 'طرق تشارك')}</h2>
            <ul className="mt-3 space-y-2.5 text-[12.5px] leading-6 text-ink-600">
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" aria-hidden /> {pick(locale, 'Learners: take a course, finish a lesson, tell us what is unclear.', 'المتعلمين: خد دورة وخلص درس وقولنا إيه غير الواضح.')}</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" aria-hidden /> {pick(locale, 'Instructors: adapt the curriculum for your classroom.', 'المدربين: كيّف المنهج لفصلك.')}</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" aria-hidden /> {pick(locale, 'Parents: use the parent dashboard and set honest weekly goals.', 'أولياء الأمور: استخدم لوحة المتابعة وحدد أهداف أسبوعية واقعية.')}</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/register" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Create an account', 'اعمل حساب')}</Link>
              <Link href="/contact" className="btn-secondary !py-2 !text-[12px]">{pick(locale, 'Talk to us', 'كلمنا')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
