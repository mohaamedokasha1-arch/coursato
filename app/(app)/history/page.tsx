import Link from 'next/link';
import { CalendarClock, ExternalLink } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate, formatMinutes } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Activity History', description: 'A full log of lessons, quizzes, practice sessions and words.', path: '/history', noIndex: true });

const TYPE_LABEL: Record<string, { en: string; ar: string; tone: string }> = {
  lesson: { en: 'Lesson', ar: 'درس', tone: 'bg-royal-50 text-royal-700' },
  grammar: { en: 'Grammar', ar: 'جرامر', tone: 'bg-grape-50 text-grape-700' },
  vocabulary: { en: 'Vocabulary', ar: 'مفردات', tone: 'bg-mint-50 text-mint-700' },
  reading: { en: 'Reading', ar: 'قراءة', tone: 'bg-sky-50 text-sky-700' },
  listening: { en: 'Listening', ar: 'استماع', tone: 'bg-coral-50 text-coral-700' },
  writing: { en: 'Writing', ar: 'كتابة', tone: 'bg-sun-50 text-sun-800' },
  conversation: { en: 'Conversation', ar: 'محادثة', tone: 'bg-royal-50 text-royal-700' },
  quiz: { en: 'Quiz', ar: 'كويز', tone: 'bg-sun-50 text-sun-800' },
  challenge: { en: 'Challenge', ar: 'تحدي', tone: 'bg-coral-50 text-coral-700' },
  game: { en: 'Game', ar: 'لعبة', tone: 'bg-grape-50 text-grape-700' },
};

export default async function HistoryPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const groups = p.activity.reduce<Record<string, typeof p.activity>>((acc, a) => {
    const day = a.at.slice(0, 10);
    acc[day] = acc[day] ?? [];
    acc[day].push(a);
    return acc;
  }, {});
  const days = Object.keys(groups).sort((a, b) => b.localeCompare(a));
  const totalXp = p.activity.reduce((a, r) => a + r.xp, 0);
  const totalMin = p.activity.reduce((a, r) => a + r.minutes, 0);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Activity history', 'سجل النشاط')}</h1>
          <p className="mt-1 text-[13px] text-ink-500">{p.activity.length} {pick(locale, 'recorded sessions', 'جلسة مسجلة')} · {formatMinutes(totalMin, locale)} · {totalXp} XP</p>
        </div>
        <Link href="/progress" className="btn-secondary !py-2 !text-[12px]">{pick(locale, 'Charts', 'الرسومات')}</Link>
      </header>

      {p.activity.length === 0 ? (
        <EmptyState icon={<CalendarClock className="h-6 w-6" aria-hidden />} title={pick(locale, 'Nothing logged yet', 'لسه مفيش سجل')} text={pick(locale, 'Every lesson, quiz and practice session is recorded here automatically.', 'كل درس وكويز وجلسة تدريب بتتسجل هنا تلقائيًا.')} />
      ) : (
        <div className="space-y-6">
          {days.map((day) => {
            const rows = groups[day];
            const min = rows.reduce((a, r) => a + r.minutes, 0);
            const xp = rows.reduce((a, r) => a + r.xp, 0);
            return (
              <section key={day}>
                <div className="flex items-center justify-between gap-2 border-b border-ink-200 pb-1.5">
                  <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-500">{formatDate(day, locale)}</h2>
                  <p className="text-[10.5px] font-bold text-ink-400">{min} {pick(locale, 'min', 'دقيقة')} · +{xp} XP</p>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {rows.map((a) => {
                    const kind = a.type.split(':')[0];
                    const meta = TYPE_LABEL[kind] ?? TYPE_LABEL.lesson;
                    return (
                      <li key={a.id} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white px-3 py-2.5">
                        <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide ${meta.tone}`}>{locale === 'ar' ? meta.ar : meta.en}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12.5px] font-semibold text-navy-900">{pick(locale, a.label, a.labelAr)}</p>
                          <p className="text-[10px] text-ink-400">{a.minutes} {pick(locale, 'min', 'دقيقة')}</p>
                        </div>
                        <span className="shrink-0 text-[10.5px] font-extrabold text-sun-700">+{a.xp}</span>
                        {a.href && <Link href={a.href} className="shrink-0 text-ink-300 hover:text-royal-600" aria-label={pick(locale, 'Open', 'افتح')}><ExternalLink className="h-3.5 w-3.5" aria-hidden /></Link>}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
