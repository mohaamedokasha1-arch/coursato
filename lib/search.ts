import type { CEFR, Locale } from '@/lib/types';
import { grammarTopics } from '@/data/grammar';
import { courses } from '@/data/courses';
import { readingMaterials } from '@/data/reading';
import { listeningTracks } from '@/data/listening';
import { conversationScenarios } from '@/data/conversations';
import { adultWords } from '@/data/vocabulary';
import { writingTasks } from '@/data/writing';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';
import { levelGuides } from '@/data/levels';
import { blogPosts } from '@/data/blog';

export type SearchKind = 'course' | 'grammar' | 'vocabulary' | 'reading' | 'listening' | 'conversation' | 'writing' | 'kids-unit' | 'game' | 'level' | 'blog' | 'page';

export type SearchDoc = {
  id: string;
  kind: SearchKind;
  title: string;
  titleAr: string;
  note: string;
  noteAr: string;
  href: string;
  level?: CEFR;
  keywords: string;
};

export type SearchHit = SearchDoc & { score: number };

export const KIND_LABEL: Record<SearchKind, { en: string; ar: string }> = {
  course: { en: 'Course', ar: 'دورة' },
  grammar: { en: 'Grammar', ar: 'جرامر' },
  vocabulary: { en: 'Word', ar: 'كلمة' },
  reading: { en: 'Reading', ar: 'قراءة' },
  listening: { en: 'Listening', ar: 'استماع' },
  conversation: { en: 'Conversation', ar: 'محادثة' },
  writing: { en: 'Writing', ar: 'كتابة' },
  'kids-unit': { en: 'Kids unit', ar: 'وحدة أطفال' },
  game: { en: 'Game', ar: 'لعبة' },
  level: { en: 'Level guide', ar: 'دليل مستوى' },
  blog: { en: 'Blog', ar: 'مدونة' },
  page: { en: 'Page', ar: 'صفحة' },
};

/** Static navigation entries that deserve to be findable. */
const PAGES: SearchDoc[] = [
  { id: 'p-dash', kind: 'page', title: 'Dashboard', titleAr: 'لوحة التحكم', note: 'Your XP, streak, missions and next lesson', noteAr: 'نقاطك وسلسلتك ومهامك والدرس الجاي', href: '/dashboard', keywords: 'home start progress' },
  { id: 'p-courses', kind: 'page', title: 'Course catalogue', titleAr: 'دليل الدورات', note: 'Every adult and kids course on COURSENO', noteAr: 'كل دورات الكبار والأطفال في كورسينو', href: '/courses', keywords: 'catalogue browse enrol enroll' },
  { id: 'p-practice', kind: 'page', title: 'Practice hub', titleAr: 'مركز التدريب', note: 'Grammar, vocabulary, reading, listening, writing, speaking', noteAr: 'جرامر ومفردات وقراءة واستماع وكتابة ومحادثة', href: '/practice', keywords: 'practice exercises all' },
  { id: 'p-placement', kind: 'page', title: 'Placement test', titleAr: 'اختبار تحديد المستوى', note: '30 questions, weighted scoring, CEFR estimate', noteAr: '٣٠ سؤال بتصحيح موزون وتقدير CEFR', href: '/placement-test', keywords: 'level test cefr estimate' },
  { id: 'p-kids', kind: 'page', title: 'Kids hub', titleAr: 'ركن الأطفال', note: 'Units, games and COCO — no ads, no messaging', noteAr: 'وحدات وألعاب وكوكو — بدون إعلانات ولا رسائل', href: '/kids', keywords: 'children coco games young' },
  { id: 'p-parent', kind: 'page', title: 'Parent dashboard', titleAr: 'لوحة ولي الأمر', note: 'Progress, weekly goals and safety controls', noteAr: 'تقدم وأهداف أسبوعية وإعدادات أمان', href: '/parent', keywords: 'parent guardian children goals' },
  { id: 'p-levels', kind: 'page', title: 'CEFR level guides', titleAr: 'أدلة مستويات CEFR', note: 'What each level means and how to move up', noteAr: 'كل مستوى معناه إيه وإزاي تطلع', href: '/levels', keywords: 'a1 a2 b1 b2 c1 c2 roadmap' },
  { id: 'p-verify', kind: 'page', title: 'Verify a certificate', titleAr: 'تحقق من شهادة', note: 'Check a COURSENO certificate ID', noteAr: 'اتأكد من رقم شهادة كورسينو', href: '/verify', keywords: 'certificate validate id pdf' },
  { id: 'p-achievements', kind: 'page', title: 'Achievements', titleAr: 'الإنجازات', note: 'Badges you have unlocked', noteAr: 'الأوسمة اللي فتحتها', href: '/achievements', keywords: 'badges trophies' },
  { id: 'p-vocab-review', kind: 'page', title: 'Vocabulary review', titleAr: 'مراجعة المفردات', note: 'Spaced review of words you saved', noteAr: 'مراجعة متباعدة للكلمات اللي حفظتها', href: '/practice/vocabulary/review', keywords: 'flashcards srs words review' },
  { id: 'p-blog', kind: 'page', title: 'The blog', titleAr: 'المدونة', note: 'Long-form articles from the curriculum team', noteAr: 'مقالات مطولة من فريق المنهج', href: '/blog', keywords: 'articles reading tips' },
  { id: 'p-faq', kind: 'page', title: 'FAQ', titleAr: 'الأسئلة الشائعة', note: 'Pricing, certificates, AI, kids and data', noteAr: 'الأسعار والشهادات وAI والأطفال والبيانات', href: '/faq', keywords: 'questions help answers' },
  { id: 'p-pricing', kind: 'page', title: 'Pricing', titleAr: 'الأسعار', note: 'Free during public beta', noteAr: 'مجاني في البيتا العامة', href: '/pricing', keywords: 'cost price free plan' },
  { id: 'p-contact', kind: 'page', title: 'Contact', titleAr: 'التواصل', note: 'Reach the team', noteAr: 'كلم الفريق', href: '/contact', keywords: 'support email message help' },
];

export const searchIndex: SearchDoc[] = [
  ...PAGES,
  ...courses.map((c) => ({
    id: `c-${c.id}`, kind: 'course' as const, title: c.title, titleAr: c.titleAr,
    note: c.tagline, noteAr: c.taglineAr, href: `/courses/${c.slug}`, level: c.level,
    keywords: `${c.slug} ${c.description} ${c.objectives.join(' ')} course`,
  })),
  ...grammarTopics.map((g) => ({
    id: `g-${g.id}`, kind: 'grammar' as const, title: g.title, titleAr: g.titleAr,
    note: g.summary, noteAr: g.summaryAr, href: `/practice/grammar/${g.slug}`, level: g.level,
    keywords: `${g.slug} grammar rule ${g.examples.map((e) => e.en).join(' ')}`,
  })),
  ...adultWords.map((w) => ({
    id: `w-${w.id}`, kind: 'vocabulary' as const, title: `${w.en} — ${w.ar}`, titleAr: w.ar,
    note: `${w.pos} · ${w.example}`, noteAr: w.exampleAr, href: `/practice/dictionary/${encodeURIComponent(w.en.toLowerCase())}`,
    level: w.level, keywords: `${w.en} ${w.ar} ${w.category} ${w.synonyms?.join(' ') ?? ''} word`,
  })),
  ...readingMaterials.map((r) => ({
    id: `r-${r.id}`, kind: 'reading' as const, title: r.title, titleAr: r.titleAr,
    note: r.summary, noteAr: r.summaryAr, href: `/stories/${r.slug}`, level: r.level,
    keywords: `${r.slug} ${r.kind} reading story ${r.text.slice(0, 220)}`,
  })),
  ...listeningTracks.map((l) => ({
    id: `l-${l.id}`, kind: 'listening' as const, title: l.title, titleAr: l.titleAr,
    note: `${l.kind} · ${l.minutes} min`, noteAr: `${l.minutes} دقيقة`, href: `/practice/listening/${l.slug}`,
    level: l.level, keywords: `${l.slug} listening audio ${l.kind} ${l.lines.slice(0, 4).map((x) => x.text).join(' ')}`,
  })),
  ...conversationScenarios.map((c) => ({
    id: `cv-${c.id}`, kind: 'conversation' as const, title: c.title, titleAr: c.titleAr,
    note: c.setting, noteAr: c.setting, href: `/practice/conversation/${c.slug}`, level: c.level,
    keywords: `${c.slug} conversation speaking roleplay ${c.setting}`,
  })),
  ...writingTasks.map((w) => ({
    id: `wr-${w.id}`, kind: 'writing' as const, title: w.title, titleAr: w.titleAr,
    note: w.prompt.slice(0, 120), noteAr: w.promptAr.slice(0, 120), href: `/practice/writing/${w.slug}`, level: w.level,
    keywords: `${w.slug} writing essay email task`,
  })),
  ...kidsUnits.map((u) => ({
    id: `k-${u.id}`, kind: 'kids-unit' as const, title: u.title, titleAr: u.titleAr,
    note: u.intro.slice(0, 130), noteAr: u.introAr.slice(0, 130), href: `/kids/unit/${u.slug}`,
    keywords: `${u.slug} kids children ${u.words.map((w) => w.en).join(' ')}`,
  })),
  ...games.map((g) => ({
    id: `gm-${g.id}`, kind: 'game' as const, title: g.title, titleAr: g.titleAr,
    note: g.description, noteAr: g.descriptionAr, href: `/kids/games/${g.slug}`,
    keywords: `${g.slug} game ${g.engine} kids fun`,
  })),
  ...levelGuides.map((l) => ({
    id: `lv-${l.id}`, kind: 'level' as const, title: l.title, titleAr: l.title,
    note: l.subtitle, noteAr: l.subtitleAr, href: `/levels/${l.id}`, level: l.id,
    keywords: `cefr level ${l.id} ${l.canDo.join(' ')}`,
  })),
  ...blogPosts.map((b) => ({
    id: `b-${b.id}`, kind: 'blog' as const, title: b.title, titleAr: b.titleAr,
    note: b.excerpt, noteAr: b.excerptAr, href: `/blog/${b.slug}`,
    keywords: `${b.topic} ${b.excerpt}`,
  })),
];

function norm(s: string): string {
  return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
}

/** Score a document against a query. Ranking: exact title > title prefix > title word > AR title > keywords > note. */
export function searchDocs(query: string, limit = 40): SearchHit[] {
  const q = norm(query.trim());
  if (q.length < 2) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const doc of searchIndex) {
    const title = norm(`${doc.title} ${doc.titleAr}`);
    const titleAr = norm(doc.titleAr);
    const note = norm(`${doc.note} ${doc.noteAr}`);
    const keywords = norm(doc.keywords);
    let score = 0;

    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 60;
    else if (title.includes(q)) score += 38;
    if (titleAr.includes(q)) score += 22;
    if (keywords.includes(q)) score += 14;
    if (note.includes(q)) score += 7;

    // every term should contribute; penalise partial matches
    let matchedTerms = 0;
    for (const t of terms) {
      let termScore = 0;
      if (title.includes(t)) termScore += 12;
      else if (keywords.includes(t)) termScore += 5;
      else if (note.includes(t)) termScore += 2;
      if (termScore > 0) matchedTerms += 1;
      score += termScore;
    }
    if (matchedTerms === 0) continue;
    if (matchedTerms < terms.length) score -= 8 * (terms.length - matchedTerms);

    // small kind weighting: courses + grammar lead, raw words trail
    const weight = doc.kind === 'vocabulary' ? -4 : doc.kind === 'course' || doc.kind === 'grammar' ? 4 : 0;
    score += weight;

    if (score > 0) hits.push({ ...doc, score });
  }

  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

export function labelFor(kind: SearchKind, locale: Locale): string {
  return KIND_LABEL[kind][locale];
}
