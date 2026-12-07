import { CheckCircle2, Sparkles, Star, Trophy } from 'lucide-react';
import { Coco } from '@/components/brand/Coco';

export function AuthAside({ locale }: { locale: 'en' | 'ar' }) {
  const points =
    locale === 'ar'
      ? ['٣٢ موضوع جرامر بشرح عربي', '٢٢ تصنيف مفردات مع تكرار متباعد', '١٢ سيناريو محادثة متفرع', 'شهادات قابلة للتحقق']
      : ['32 grammar topics with Arabic explanations', '22 vocabulary categories with spaced repetition', '12 branching conversation simulations', 'Verifiable certificates'];
  return (
    <div className="relative h-full overflow-hidden rounded-3xl bg-navy-950 p-8 text-white">
      <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-royal-600/30 blur-2xl" aria-hidden />
      <div className="absolute -bottom-16 -start-10 h-48 w-48 rounded-full bg-grape-600/20 blur-3xl" aria-hidden />
      <div className="relative">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-sky-300">
          <Sparkles className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'أكاديمية كاملة' : 'A complete academy'}
        </p>
        <h2 className="mt-4 font-display text-2xl font-extrabold leading-snug">
          {locale === 'ar' ? 'الإنجليزي بيفتحلك أبواب فرص ملهاش حدود.' : 'English opens a world of opportunities.'}
        </h2>
        <p className="mt-2 text-[13px] leading-6 text-white/60">
          {locale === 'ar'
            ? 'من أول كلمة لحد تقديم شغل بثقة — مسار واضح، تمرين يومي، وتقدم بيظهر.'
            : 'From your first word to presenting at work with confidence — a clear path, daily practice and visible progress.'}
        </p>
        <ul className="mt-6 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-[12.5px] leading-5 text-white/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-400" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-7 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <Trophy className="h-4 w-4 text-sun-300" aria-hidden />
            <p className="mt-1 text-[11px] font-bold text-white/80">{locale === 'ar' ? 'شهادات موثقة' : 'Verifiable certificates'}</p>
            <p className="text-[10px] text-white/40">{locale === 'ar' ? 'بعد ١٠٠٪ إتمام' : 'After 100% completion'}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <Star className="h-4 w-4 text-sun-300" aria-hidden />
            <p className="mt-1 text-[11px] font-bold text-white/80">{locale === 'ar' ? 'مجاني للبدء' : 'Free to start'}</p>
            <p className="text-[10px] text-white/40">{locale === 'ar' ? 'بدون بطاقة بنكية' : 'No credit card'}</p>
          </div>
        </div>
        <div className="mt-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <Coco className="h-12 w-12 shrink-0" mood="happy" />
          <p className="text-[11.5px] leading-5 text-white/70">
            {locale === 'ar' ? '«أهلًا! أنا كوكو. أرافق الأطفال في عالم اللعب والتعلم الآمن.»' : '“Hi! I’m Coco. I guide kids through a safe world of play and learning.”'}
          </p>
        </div>
      </div>
    </div>
  );
}
