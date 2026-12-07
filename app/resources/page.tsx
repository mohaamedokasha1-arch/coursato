import Link from 'next/link';
import { BookOpen, CalendarDays, Download, Layers, Repeat2 } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { PhrasalTable, IrregularTable } from '@/components/resources/ResourceTables';
import { irregularVerbs, phrasalVerbs, studyPlan } from '@/data/reference';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free Resources — Phrasal Verbs, Irregular Verbs & 30-Day Plan',
  description: 'Printable COURSENO study resources: 41 phrasal verbs with Arabic meanings, 68 irregular verbs, a 30-day study plan and links to every academy.',
  path: '/resources',
});

export default async function ResourcesPage() {
  const locale = await serverLocale();

  const cards = [
    { icon: Repeat2, title: pick(locale, '41 phrasal verbs', '٤١ فعل مركب'), text: pick(locale, 'Grouped by everyday, work, travel and social. Each with an Arabic meaning and example.', 'مصنفة حسب الحياة اليومية والشغل والسفر والعلاقات. كل واحد بمعنى عربي وجملة مثال.'), href: '#phrasal' },
    { icon: Layers, title: pick(locale, '68 irregular verbs', '٦٨ فعل شاذ'), text: pick(locale, 'Base, past, participle and Arabic meaning — the full table in one printable view.', 'المصدر والماضي والتصريف الثالث والمعنى العربي — الجدول كامل في صفحة واحدة.'), href: '#irregular' },
    { icon: CalendarDays, title: pick(locale, '30-day plan', 'خطة ٣٠ يوم'), text: pick(locale, 'A realistic four-week schedule that alternates input, production and assessment.', 'جدول أربع أسابيع واقعي بيدور بين المدخلات والإنتاج والتقييم.'), href: '#plan' },
    { icon: BookOpen, title: pick(locale, 'Level syllabi', 'مناهج المستويات'), text: pick(locale, 'Every CEFR level with its grammar list, vocabulary target and can-do statements.', 'كل مستوى CEFR بجرامره ومفرداته وقدراته.'), href: '/levels' },
  ];

  return (
    <>
      <PageHeader
        eyebrow={pick(locale, 'Free resources', 'موارد مجانية')}
        title={pick(locale, 'Reference sheets you can actually print', 'أوراق مرجعية تقدر تطبعها فعلًا')}
        text={pick(locale, 'No email gate, no watermark, no download button that asks for a phone number. Everything is on this page.', 'مفيش بوابة إيميل ولا علامة مائية ولا زرار تحميل بيطلب رقم تليفون. كله على الصفحة دي.')}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <a key={c.title} href={c.href} className="card-hover group p-4">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-royal-50 text-royal-700"><c.icon className="h-4 w-4" aria-hidden /></span>
              <p className="mt-2.5 text-[13px] font-bold text-navy-950 group-hover:text-royal-700">{c.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-ink-500">{c.text}</p>
            </a>
          ))}
        </div>

        <section id="phrasal" className="mt-12 scroll-mt-24" aria-labelledby="phrasal-h">
          <h2 id="phrasal-h" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Phrasal verbs', 'الأفعال المركبة')}</h2>
          <p className="mt-1 text-[12.5px] text-ink-500">
            {pick(locale, 'Forty-one verbs you will actually hear. Separable verbs can go between the verb and the particle (turn it on). The rest cannot.', 'واحد وأربعين فعل هتسمعهم فعلًا. الأفعال القابلة للفصل ممكن تحط المفعول في النص (turn it on). الباقي لأ.')}
          </p>
          <PhrasalTable verbs={phrasalVerbs} locale={locale} />
        </section>

        <section id="irregular" className="mt-12 scroll-mt-24" aria-labelledby="irregular-h">
          <h2 id="irregular-h" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Irregular verbs', 'الأفعال الشاذة')}</h2>
          <p className="mt-1 text-[12.5px] text-ink-500">
            {pick(locale, 'Sixty-eight high-frequency verbs. Learn them in families, not alphabetically — same-shape verbs are easier to hold together.', '٦٨ فعل عالي التكرار. اتعلمهم في عائلات مش أبجديًا — الأفعال اللي ليها نفس الشكل أسهل في الحفظ مع بعض.')}
          </p>
          <IrregularTable verbs={irregularVerbs} locale={locale} />
        </section>

        <section id="plan" className="mt-12 scroll-mt-24" aria-labelledby="plan-h">
          <h2 id="plan-h" className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'The 30-day plan', 'خطة الـ ٣٠ يوم')}</h2>
          <p className="mt-1 text-[12.5px] text-ink-500">{pick(locale, 'Four weeks, four phases. Adjust the volume — not the sequence.', 'أربع أسابيع وأربع مراحل. ظبط الكمية — مش الترتيب.')}</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {studyPlan.map((w, i) => (
              <li key={w.day} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-navy-950 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-white">{w.day}</span>
                  <span className="text-[10px] font-bold text-ink-400">0{i + 1}</span>
                </div>
                <h3 className="mt-2 text-[14px] font-extrabold text-navy-950">{pick(locale, w.focus, w.focusAr)}</h3>
                <ul className="mt-2 space-y-1.5">
                  {(locale === 'ar' ? w.tasksAr : w.tasks).map((t) => (
                    <li key={t} className="flex gap-1.5 text-[11px] leading-5 text-ink-500"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal-400" aria-hidden />{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-ink-200 bg-white p-4">
            <Download className="h-5 w-5 text-royal-600" aria-hidden />
            <p className="flex-1 text-[11.5px] leading-5 text-ink-500">
              {pick(locale, 'To keep a copy: print this page (Ctrl/Cmd + P). Tables are styled for A4 and the navigation is hidden when printing.', 'عشان تحتفظ بنسخة: اطبع الصفحة (Ctrl/Cmd + P). الجداول متظبطة على A4 وقوائم التنقل بتختفي في الطباعة.')}
            </p>
            <Link href="/practice" className="btn-primary !py-2 !text-[11.5px]">{pick(locale, 'Practise instead', 'اتدرب بدل كده')}</Link>
          </div>
        </section>
      </div>
    </>
  );
}
