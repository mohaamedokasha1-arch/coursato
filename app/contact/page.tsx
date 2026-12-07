import { Clock, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { ContactForm } from '@/components/contact/ContactForm';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact COURSENO',
  description: 'Questions about courses, pricing, certificates or kids’ accounts? Message the COURSENO team — every message reaches the admin inbox.',
  path: '/contact',
});

export default async function ContactPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={pick(locale, 'Talk to a human', 'كلم حد من الفريق')}
        text={pick(locale, 'No ticket robots. Your message goes to the admin console and is marked when someone has handled it.', 'مفيش بوت تذاكر. رسالتك بتروح للوحة الإدارة وبتتعلم لما حد يتعامل معاها.')}
        tone="soft"
      />
      <div className="container-x grid gap-6 py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ContactForm />
        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Direct channels', 'قنوات مباشرة')}</h2>
            <ul className="mt-3 space-y-3 text-[12.5px]">
              <li className="flex items-start gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden /> <span><span className="block font-bold text-navy-950">hello@courseno.app</span><span className="text-[10.5px] text-ink-400">{pick(locale, 'General & partnerships', 'عام وشراكات')}</span></span></li>
              <li className="flex items-start gap-2.5"><MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden /> <span><span className="block font-bold text-navy-950">support@courseno.app</span><span className="text-[10.5px] text-ink-400">{pick(locale, 'Account & technical help', 'الحساب والدعم التقني')}</span></span></li>
              <li className="flex items-start gap-2.5"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden /> <span><span className="block font-bold text-navy-950">{pick(locale, 'Sun–Thu, 10:00–18:00', 'الأحد–الخميس، ١٠:٠٠–١٨:٠٠')}</span><span className="text-[10.5px] text-ink-400">{pick(locale, 'Cairo time · replies within 2 working days', 'بتوقيت القاهرة · رد خلال يومين عمل')}</span></span></li>
              <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-600" aria-hidden /> <span><span className="block font-bold text-navy-950">{pick(locale, 'Alexandria, Egypt', 'الإسكندرية، مصر')}</span><span className="text-[10.5px] text-ink-400">{pick(locale, 'Remote-first team', 'فريق عن بُعد')}</span></span></li>
            </ul>
            <p className="mt-3 rounded-xl bg-ink-50 px-3 py-2 text-[10.5px] leading-4 text-ink-500">
              {pick(locale, 'These addresses are placeholders for the demo build. Replace them with your real support inbox before launch.', 'العناوين دي أمثلة للنسخة التجريبية. استبدلها بصندوق الدعم الحقيقي قبل الإطلاق.')}
            </p>
          </div>
          <div className="rounded-2xl bg-navy-950 p-4 text-white">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Check these first', 'شوف دول الأول')}</h2>
            <ul className="mt-2 space-y-1.5 text-[11.5px] text-white/70">
              <li>• <a href="/faq" className="hover:underline">{pick(locale, 'FAQ — pricing, certificates, AI', 'الأسئلة الشائعة — الأسعار والشهادات وAI')}</a></li>
              <li>• <a href="/verify" className="hover:underline">{pick(locale, 'Verify a certificate ID', 'تحقق من رقم شهادة')}</a></li>
              <li>• <a href="/levels" className="hover:underline">{pick(locale, 'CEFR level guides', 'أدلة مستويات CEFR')}</a></li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
