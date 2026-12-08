export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function shuffle<T>(arr: T[], seed = 7): T[] {
  const a = [...arr];
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function todayISO(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

export function daysBetween(a: string, b: string) {
  const ms = new Date(b + 'T00:00:00Z').getTime() - new Date(a + 'T00:00:00Z').getTime();
  return Math.round(ms / 86_400_000);
}

export function formatDate(iso: string, locale: 'en' | 'ar') {
  try {
    return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Africa/Cairo',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function formatMinutes(mins: number, locale: 'en' | 'ar') {
  if (mins < 60) return `${mins} ${locale === 'ar' ? 'دقيقة' : 'min'}`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (locale === 'ar') return `${h} س ${m ? `${m} د` : ''}`.trim();
  return `${h}h${m ? ` ${m}m` : ''}`;
}

export function normalizeAnswer(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isAnswerCorrect(given: string, answers: string[]) {
  const g = normalizeAnswer(given);
  return answers.some((a) => normalizeAnswer(a) === g);
}

export const LEVEL_LABEL: Record<string, { en: string; ar: string; color: string }> = {
  'pre-a1': { en: 'Pre-A1 · Starter', ar: 'ما قبل A1 · مبتدئ تمامًا', color: 'bg-ink-100 text-ink-700' },
  a1: { en: 'A1 · Beginner', ar: 'A1 · مبتدئ', color: 'bg-mint-100 text-mint-800' },
  a2: { en: 'A2 · Elementary', ar: 'A2 · أساسي', color: 'bg-sky-100 text-sky-800' },
  b1: { en: 'B1 · Intermediate', ar: 'B1 · متوسط', color: 'bg-royal-100 text-royal-700' },
  b2: { en: 'B2 · Upper Intermediate', ar: 'B2 · فوق المتوسط', color: 'bg-grape-100 text-grape-800' },
  c1: { en: 'C1 · Advanced', ar: 'C1 · متقدم', color: 'bg-sun-100 text-sun-800' },
  c2: { en: 'C2 · Proficiency', ar: 'C2 · إتقان', color: 'bg-coral-100 text-coral-800' },
  unknown: { en: 'Not assessed', ar: 'لم يُحدد بعد', color: 'bg-ink-100 text-ink-600' },
};

export function levelLabel(level: string, locale: 'en' | 'ar') {
  const k = LEVEL_LABEL[level] ?? LEVEL_LABEL.unknown;
  return locale === 'ar' ? k.ar : k.en;
}

export function levelColor(level: string) {
  return (LEVEL_LABEL[level] ?? LEVEL_LABEL.unknown).color;
}

export const CEFR_ORDER = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const;

export function nextLevel(level: string) {
  const i = CEFR_ORDER.indexOf(level as (typeof CEFR_ORDER)[number]);
  return i >= 0 && i < CEFR_ORDER.length - 1 ? CEFR_ORDER[i + 1] : null;
}

export function xpToLevel(xp: number) {
  const thresholds = [0, 100, 250, 500, 900, 1500, 2300, 3400, 4800, 6500];
  let lvl = 1;
  for (let i = 1; i < thresholds.length; i++) if (xp >= thresholds[i]) lvl = i + 1;
  const next = thresholds[lvl] ?? thresholds[thresholds.length - 1] + 2000;
  const prev = thresholds[lvl - 1] ?? 0;
  return { level: lvl, next, prev, pct: Math.min(100, Math.round(((xp - prev) / (next - prev)) * 100)) };
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function pct(part: number, total: number) {
  if (!total) return 0;
  return Math.max(0, Math.min(100, Math.round((part / total) * 100)));
}

export function truncate(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
}
