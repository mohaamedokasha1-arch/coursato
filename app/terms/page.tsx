import Link from 'next/link';
import { PageHeader } from '@/components/ui';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Terms & Conditions',
  description: 'The terms that govern using COURSENO: accounts, acceptable use, certificates, intellectual property and disclaimer.',
  path: '/terms',
});

const SECTIONS = [
  {
    h: 'Using COURSENO',
    hAr: 'استخدام كورسينو',
    p: 'You may use COURSENO for personal English learning, or under a school or company arrangement. You must be at least 13 to hold your own account. Younger learners must use a profile created and supervised by a parent or guardian.',
    pAr: 'تقدر تستخدم كورسينو لتعلم الإنجليزي شخصيًا، أو باتفاق مع مدرسة أو شركة. لازم يكون عمرك ١٣ سنة على الأقل عشان يكون عندك حساب لوحدك. الأصغر لازم يستخدموا ملف بيتعمله ويتشرف عليه ولي أمر.',
  },
  {
    h: 'Your account',
    hAr: 'حسابك',
    p: 'Keep your password private. You are responsible for activity on your account. Do not share a login, resell access, or create accounts for other people without their knowledge. We may suspend accounts that attack the service, scrape content at scale, or abuse other learners.',
    pAr: 'خلي كلمة سرك خاصة. إنت مسؤول عن النشاط على حسابك. ماتشاركش الدخول، وماتبيعش الوصول، وماتعملش حسابات لناس تانية من غير علمهم. ممكن نوقف حسابات بتهاجم الخدمة أو بتسحب المحتوى بكميات كبيرة أو بتسيء لمتعلمين تانيين.',
  },
  {
    h: 'Educational content and limits',
    hAr: 'المحتوى التعليمي وحدوده',
    p: 'Our lessons, explanations and answer keys are written by the curriculum team with care, but language learning material can contain errors. If you find one, tell us and we will fix it. Automated feedback (writing checks, placement estimates) is an aid, not a professional certification, and we label exactly what it measures.',
    pAr: 'دروسنا وشرحنا ومفاتيح الإجابات مكتوبة بفريق المنهج بعناية، بس ممكن المحتوى التعليمي يحتوي أخطاء. لو لقيت خطأ، قولنا وهنصلحه. التغذية الآلية (فحص الكتابة وتقدير المستوى) مساعدة مش شهادة مهنية، وبنوضح بالظبط هي بتقيس إيه.',
  },
  {
    h: 'Certificates',
    hAr: 'الشهادات',
    p: 'A COURSENO certificate confirms that every lesson in a specific course was completed. It does not certify speaking fluency, does not replace a recognised language exam, and should not be presented as one. Misrepresenting a certificate — including tampering with its PDF or verification ID — is a breach of these terms.',
    pAr: 'شهادة كورسينو بتأكد إتمام كل دروس دورة معينة. مابتشهدش بطلاقة المحادثة، ومابتغنيش عن امتحان لغة معتمد، ومينفعش تتقدم كأنها واحدة. تحريف الشهادة — بما في ذلك التلاعب في PDF أو رقم التحقق — مخالفة للشروط دي.',
  },
  {
    h: 'Intellectual property',
    hAr: 'الملكية الفكرية',
    p: 'The COURSENO name, COCO the owl, and all lesson content are our property. You may print or save materials for personal study, and teachers may adapt shared materials for their own classroom with attribution. You may not republish, resell or train commercial models on the content.',
    pAr: 'اسم كورسينو وكوكو البومة وكل محتوى الدروس ملكنا. تقدر تطبع أو تحفظ المواد للدراسة الشخصية، والمدرسين يقدروا يعدّلوا المواد للمشاركة في فصولهم مع ذكر المصدر. ممنوع إعادة النشر أو البيع أو تدريب موديلات تجارية على المحتوى.',
  },
  {
    h: 'Pricing and changes',
    hAr: 'الأسعار والتغييرات',
    p: 'COURSENO is free during public beta. If a paid tier launches, existing learning content will not be retroactively locked, and we will give at least 30 days notice before any change affects existing accounts.',
    pAr: 'كورسينو مجاني في البيتا العامة. لو اتطلقت باقة مدفوعة، المحتوى التعليمي الحالي مش هيتقفل بأثر رجعي، وهندي إشعار ٣٠ يوم على الأقل قبل أي تغيير يمس الحسابات الحالية.',
  },
  {
    h: 'Disclaimer',
    hAr: 'إخلاء المسؤولية',
    p: 'COURSENO is provided as-is. We aim for high availability but cannot guarantee uninterrupted access. We are not liable for exam outcomes, hiring decisions or other consequences of using the platform. Nothing here constitutes legal or professional advice.',
    pAr: 'كورسينو مقدمة كما هي. بنستهدف توفر عالي بس مابنضمنش وصول بدون انقطاع. ماحناش مسؤولين عن نتائج امتحانات أو قرارات توظيف أو نتائج تانية لاستخدام المنصة. مفيش هنا نصيحة قانونية أو مهنية.',
  },
  {
    h: 'Governing law',
    hAr: 'القانون الحاكم',
    p: 'These terms are governed by the laws of the Arab Republic of Egypt. Disputes will first be raised with us directly through the contact form before any formal process.',
    pAr: 'الشروط دي بيحكمها قانون جمهورية مصر العربية. الخلافات هتترفع لنا مباشرة من نموذج التواصل قبل أي إجراء رسمي.',
  },
];

export default async function TermsPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={pick(locale, 'Terms & Conditions', 'الشروط والأحكام')}
        text={pick(locale, 'The rules of the road, written to be read. Last updated 1 December 2025.', 'قواعد الطريق، مكتوبة عشان تتقرأ. آخر تحديث ١ ديسمبر ٢٠٢٥.')}
        tone="soft"
      />
      <div className="container-x max-w-3xl py-12">
        <div className="space-y-7">
          {SECTIONS.map((s, i) => (
            <section key={s.h}>
              <h2 className="font-display text-xl font-extrabold text-navy-950">{i + 1}. {locale === 'ar' ? s.hAr : s.h}</h2>
              <p className={locale === 'ar' ? 'mt-1.5 font-arabic text-[13.5px] leading-8 text-ink-600' : 'mt-1.5 text-[13.5px] leading-8 text-ink-600'} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                {locale === 'ar' ? s.pAr : s.p}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-ink-200 bg-ink-50/60 p-5">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Related', 'مرتبط')}</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <Link href="/privacy" className="btn-secondary !py-2 !text-[11.5px]">{pick(locale, 'Privacy Policy', 'سياسة الخصوصية')}</Link>
            <Link href="/faq" className="btn-secondary !py-2 !text-[11.5px]">{pick(locale, 'FAQ', 'الأسئلة الشائعة')}</Link>
            <Link href="/contact" className="btn-secondary !py-2 !text-[11.5px]">{pick(locale, 'Contact us', 'كلمنا')}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
