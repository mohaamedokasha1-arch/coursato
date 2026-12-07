import Link from 'next/link';
import { HelpCircle, MessageCircleQuestion } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Frequently Asked Questions — COURSENO',
  description: 'Honest answers about pricing, levels, certificates, kids’ safety, AI use, data storage and how to run COURSENO yourself.',
  path: '/faq',
});

type Faq = { q: string; qAr: string; a: string; aAr: string };

const GROUPS: { title: string; titleAr: string; items: Faq[] }[] = [
  {
    title: 'Learning',
    titleAr: 'التعلم',
    items: [
      {
        q: 'How do I know my level?',
        qAr: 'أعرف مستواي إزاي؟',
        a: 'Take the free 30-question placement test. It scores grammar, vocabulary, reading and listening with weighted difficulty and gives a CEFR estimate plus a recommended course. It is an estimate — speaking and writing need a teacher’s assessment.',
        aAr: 'اعمل اختبار تحديد المستوى المجاني (٣٠ سؤال). بيصحح جرامر ومفردات وقراءة واستماع بصعوبة موزونة ويديك تقدير CEFR ودورة مقترحة. النتيجة تقدير — المحادثة والكتابة محتاجين تقييم مدرّس.',
      },
      {
        q: 'Is there a fixed study schedule?',
        qAr: 'في جدول دراسة ثابت؟',
        a: 'No. Courses are self-paced and every unit can be done in short 10–25 minute sessions. We recommend 15–30 minutes most days rather than long weekend blocks.',
        aAr: 'لأ. الدورات بوتيرتك وكل وحدة تقدر تخلصها في جلسات ١٠–٢٥ دقيقة. بننصح بـ ١٥–٣٠ دقيقة معظم الأيام بدل جلسات طويلة في الويكند.',
      },
      {
        q: 'Do I need to finish a level before starting a specialist course?',
        qAr: 'لازم أخلص مستوى قبل الدورة المتخصصة؟',
        a: 'No, but they work best from A2 upward. Interview English assumes you can already form past-tense sentences; Programming English assumes basic present simple.',
        aAr: 'لأ، بس بتبقى أنسب من A2 وطالع. إنجليزي المقابلات بيفترض إنك تقدر تعمل جمل ماضي، وإنجليزي البرمجة بيفترض أساسيات المضارع البسيط.',
      },
    ],
  },
  {
    title: 'Pricing & certificates',
    titleAr: 'الأسعار والشهادات',
    items: [
      {
        q: 'Is COURSENO really free?',
        qAr: 'كورسينو مجاني فعلًا؟',
        a: 'During the public beta, all core learning is free — lessons, practice academies, games and certificates. The pricing page lists what a future paid tier would include, clearly marked as planned.',
        aAr: 'في البيتا العامة كل التعلم الأساسي مجاني — الدروس والأكاديميات والألعاب والشهادات. صفحة الأسعار بتوضح إيه اللي هيكون في الباقة المدفوعة مستقبلًا ومعلّم إنها مخططة.',
      },
      {
        q: 'How does the certificate work?',
        qAr: 'الشهادة بتشتغل إزاي؟',
        a: 'When the server counts every lesson in a certifying course as completed, it creates a certificate row with a unique verification ID. You can download a real PDF and anyone can verify the ID on the public /verify page.',
        aAr: 'لما السيرفر يعد كل دروس الدورة المكتملة، بيعمل شهادة برقم تحقق فريد. تقدر تحمّل PDF حقيقي وأي حد يتأكد من الرقم في صفحة /verify العامة.',
      },
      {
        q: 'Can a certificate prove my speaking level?',
        qAr: 'الشهادة بتثبت مستوى المحادثة؟',
        a: 'No, and it never claims to. It certifies completion of a course’s lessons. Speaking quality needs a human listener — we say this on the certificate page too.',
        aAr: 'لأ، ومابتدعيش كده. بتشهد بإتمام دروس الدورة. جودة المحادثة محتاجة مستمع بشري — وبنقول ده في صفحة الشهادة كمان.',
      },
    ],
  },
  {
    title: 'Technology & AI',
    titleAr: 'التكنولوجيا والذكاء الاصطناعي',
    items: [
      {
        q: 'Do you use AI to grade my writing or pronunciation?',
        qAr: 'بتستخدموا AI لتصحيح الكتابة أو النطق؟',
        a: 'No. Writing gets a transparent rule-based report (length, sentence structure, capitals, punctuation, required phrases) and explicitly says it does not judge ideas. Pronunciation uses the browser’s speech synthesis for model audio and a self-assessment rubric — not automated scoring.',
        aAr: 'لأ. الكتابة بتاخد تقرير شفاف بالقواعد (الطول وبناء الجمل والكابيتال والترقيم والعبارات المطلوبة) وبيقول صراحة إنه مابيحكمش على الأفكار. النطق بيستخدم صوت المتصفح للنموذج وقائمة تقييم ذاتي — مش تصحيح آلي.',
      },
      {
        q: 'Why does audio sometimes sound robotic?',
        qAr: 'ليه الصوت بيبان آلي أحيانًا؟',
        a: 'Because it is your device’s built-in voice, not a studio recording. We label it honestly. The transcript is always visible so nothing depends on audio working.',
        aAr: 'لأنه صوت الجهاز المدمج، مش تسجيل استوديو. بنوضح ده بصدق. النص دايمًا متاح عشان مفيش حاجة تعتمد على الصوت شغال.',
      },
      {
        q: 'Where is my data stored?',
        qAr: 'بياناتي بتتخزن فين؟',
        a: 'Out of the box, in a local JSON file on the server that runs the app. If Supabase is configured, in a Postgres database with row-level security. The banner at the top of the app tells you which mode is active.',
        aAr: 'افتراضيًا في ملف JSON محلي على السيرفر اللي بيشغل التطبيق. لو Supabase متظبط، في قاعدة Postgres بـ Row Level Security. الشريط أعلى التطبيق بيقول الوضع النشط.',
      },
    ],
  },
  {
    title: 'Kids & safety',
    titleAr: 'الأطفال والأمان',
    items: [
      {
        q: 'Can my child create their own account?',
        qAr: 'طفلي يقدر يعمل حسابه بنفسه؟',
        a: 'No. Children’s profiles are created by a parent or guardian after explicit consent. Kids cannot message anyone, cannot be found publicly and see no ads.',
        aAr: 'لأ. ملفات الأطفال بتتعمل من ولي الأمر بعد موافقة صريحة. الطفل مابيقدرش يراسل حد، ومابيتلاقاش علنًا، وبيشوف إعلانات.',
      },
      {
        q: 'Is the microphone used to record my child?',
        qAr: 'الميكروفون بيسجل طفلي؟',
        a: 'Speaking practice asks for microphone permission explicitly and keeps the recording inside the browser. Nothing is uploaded. The child can use the listening-only mode instead.',
        aAr: 'تدريب المحادثة بيطلب إذن الميكروفون صراحةً وبيحتفظ بالتسجيل جوه المتصفح. مفيش حاجة بتترفع. الطفل يقدر يستخدم وضع السماع بس.',
      },
    ],
  },
];

export default async function FaqPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title={pick(locale, 'Straight answers', 'إجابات مباشرة')}
        text={pick(locale, 'If something here is not clear, write to us — the contact form reaches a person, not a bot.', 'لو حاجة مش واضحة، اكتبلنا — نموذج التواصل بيوصل لبني آدم مش بوت.')}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="mx-auto max-w-3xl space-y-8">
          {GROUPS.map((g) => (
            <section key={g.title} aria-labelledby={`faq-${g.title}`}>
              <h2 id={`faq-${g.title}`} className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{pick(locale, g.title, g.titleAr)}</h2>
              <div className="mt-3 space-y-2">
                {g.items.map((f) => (
                  <details key={f.q} className="group rounded-2xl border border-ink-200 bg-white px-4 py-3 open:border-royal-200 open:bg-royal-50/20">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                      <span className="flex gap-2 text-[13.5px] font-bold text-navy-950"><HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-royal-500" aria-hidden /> {pick(locale, f.q, f.qAr)}</span>
                      <span className="mt-0.5 text-[16px] leading-none text-ink-300 transition group-open:rotate-45" aria-hidden>+</span>
                    </summary>
                    <p className="mt-2 ps-6 text-[12.5px] leading-6 text-ink-600">{pick(locale, f.a, f.aAr)}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}

          <div className="rounded-2xl bg-navy-950 p-6 text-center text-white">
            <MessageCircleQuestion className="mx-auto h-7 w-7 text-sky-300" aria-hidden />
            <h2 className="mt-2 font-display text-lg font-extrabold">{pick(locale, 'Still have a question?', 'لسه عندك سؤال؟')}</h2>
            <p className="mt-1 text-[12.5px] text-white/65">{pick(locale, 'Send it through the contact form — messages land in the admin console and get marked when handled.', 'ابعته من نموذج التواصل — الرسائل بتروح للوحة الإدارة وبتتعلم لما تتحل.')}</p>
            <Link href="/contact" className="btn-sun mt-4">{pick(locale, 'Contact us', 'اتصل بنا')}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
