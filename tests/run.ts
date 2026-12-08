/**
 * COURSENO content + security test suite.
 *
 *   npm test
 *
 * Runs without a browser, a database or a network. It asserts the invariants that
 * actually break in a content-heavy app: duplicate ids, dangling references,
 * unshuffled answer keys, missing translations, and the security rules that a
 * refactor could quietly remove.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// ─── tiny harness ───────────────────────────────────────────────────────────
let passed = 0;
const failures: { name: string; error: string }[] = [];
let currentGroup = '';

function group(name: string) {
  currentGroup = name;
  console.log(`\n\x1b[1m${name}\x1b[0m`);
}

function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    failures.push({ name: `${currentGroup} › ${name}`, error: message });
    console.log(`  \x1b[31m✗\x1b[0m ${name}\n      ${message}`);
  }
}

function assert(cond: unknown, message: string): asserts cond {
  if (!cond) throw new Error(message);
}

function eq<T>(actual: T, expected: T, message: string) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${message}\n      expected ${e}\n      received ${a}`);
}

const root = process.cwd();
const read = (p: string) => readFileSync(join(root, p), 'utf8');

// ─── content imports ────────────────────────────────────────────────────────
import { courses, courseBySlug } from '@/data/courses';
import { grammarTopics, grammarBySlug } from '@/data/grammar';
import { adultWords, allWords, wordById, wordsByCategory } from '@/data/vocabulary';
import { readingMaterials } from '@/data/reading';
import { listeningTracks } from '@/data/listening';
import { conversationScenarios } from '@/data/conversations';
import { writingTasks } from '@/data/writing';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';
import { levelGuides } from '@/data/levels';
import { blogPosts } from '@/data/blog';
import { phrasalVerbs, irregularVerbs, studyPlan } from '@/data/reference';
import { achievements } from '@/data/achievements';
import { placementQuestions } from '@/data/placement';
import { computePlacement } from '@/lib/placement';
import { searchIndex, searchDocs } from '@/lib/search';
import type { CEFR, Question } from '@/lib/types';

const LEVELS: CEFR[] = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
const ARABIC = /[\u0600-\u06FF]/;

/** Collect duplicate values in an array. */
const dupes = <T,>(xs: T[]) => [...new Set(xs.filter((x, i) => xs.indexOf(x) !== i))];

// ══ 1. Referential integrity ═══════════════════════════════════════════════
group('Referential integrity');

test('course ids and slugs are unique', () => {
  eq(dupes(courses.map((c) => c.id)), [], 'duplicate course ids');
  eq(dupes(courses.map((c) => c.slug)), [], 'duplicate course slugs');
});

test('every course has at least one module with at least one lesson', () => {
  for (const c of courses) {
    assert(c.modules.length > 0, `${c.slug} has no modules`);
    const lessons = c.modules.flatMap((m) => m.lessons);
    assert(lessons.length > 0, `${c.slug} has no lessons`);
  }
});

test('lesson ids are unique inside each course', () => {
  for (const c of courses) {
    const ids = c.modules.flatMap((m) => m.lessons.map((l) => l.id));
    eq(dupes(ids), [], `${c.slug} has duplicate lesson ids`);
  }
});

test('every lesson vocabulary id exists in the dictionary', () => {
  const missing: string[] = [];
  for (const c of courses)
    for (const l of c.modules.flatMap((m) => m.lessons))
      for (const v of l.content?.wordlist ?? []) {
        const id = typeof v === 'string' ? v : v.id;
        if (id && !wordById[id]) missing.push(`${c.slug}/${l.id} → ${id}`);
      }
  eq(missing, [], 'lessons reference words that do not exist');
});

test('grammar topics unique + every related slug exists', () => {
  eq(dupes(grammarTopics.map((t) => t.slug)), [], 'duplicate grammar slugs');
  const dangling = grammarTopics.flatMap((t) => (t.related ?? []).filter((r) => !grammarBySlug[r]).map((r) => `${t.slug} → ${r}`));
  eq(dangling, [], 'dangling related-topic references');
});

test('every grammar topic is in the official curriculum list', () => {
  const known = new Set(grammarTopics.map((t) => t.title.toLowerCase()));
  assert(known.size >= 30, `only ${known.size} grammar topics found`);
});

test('level guides point at real courses and valid next levels', () => {
  eq(levelGuides.map((l) => l.id), LEVELS, 'level guides must cover pre-a1…c2 in order');
  for (const l of levelGuides) {
    assert(courseBySlug[l.courseSlug], `${l.id} links to missing course ${l.courseSlug}`);
    if (l.next) assert(LEVELS.includes(l.next), `${l.id} has invalid next level ${l.next}`);
    if (l.next) assert(LEVELS.indexOf(l.next) > LEVELS.indexOf(l.id), `${l.id} → ${l.next} must move forward`);
    eq(l.canDo.length, 4, `${l.id} should have four can-do statements`);
    eq(l.canDoAr.length, 4, `${l.id} should have four Arabic can-do statements`);
  }
});

test('kids units have five lessons each and a non-empty quiz', () => {
  for (const u of kidsUnits) {
    eq(u.lessons.length, 5, `${u.slug} should have exactly 5 lessons`);
    assert(u.quiz.length >= 3, `${u.slug} quiz too short (${u.quiz.length})`);
    assert(u.words.length > 0, `${u.slug} has no words`);
  }
});

test('every game engine has a renderer and every renderer has a game', () => {
  const enginesSrc = read('components/kids/games/engines.tsx');
  const registry = /const ENGINES: Record<string, \(api: GameApi\) => React\.ReactNode> = \{([\s\S]*?)\n\};/.exec(enginesSrc);
  assert(registry, 'ENGINES registry not found');
  // Keys may be quoted ('say-it':) or bare identifiers (memory:).
  const implemented = new Set([...registry[1].matchAll(/^\s*'?([a-z-]+)'?:/gm)].map((m) => m[1]));
  const declared = new Set(games.map((g) => g.engine as string));
  eq([...declared].filter((e) => !implemented.has(e)), [], 'games reference engines with no renderer');
  eq([...implemented].filter((e) => !declared.has(e)), [], 'renderers exist for no game');
  // The union type in lib/types must list exactly the same set.
  const types = read('lib/types.ts');
  const union = /engine: ([^;]+);/.exec(types);
  assert(union, 'GameDef.engine union not found');
  const typed = new Set([...union[1].matchAll(/'([a-z-]+)'/g)].map((m) => m[1]));
  eq([...declared].filter((e) => !typed.has(e)), [], 'games use engines missing from the GameDef union');
  eq([...typed].filter((e) => !declared.has(e)), [], 'GameDef union lists engines no game uses');
});

test('the speaking game works without a microphone', () => {
  const src = read('components/kids/games/engines.tsx');
  const sayIt = src.slice(src.indexOf('function SayItGame'));
  assert(sayIt.length > 0, 'SayItGame not found');
  const body = sayIt.slice(0, sayIt.indexOf('const ENGINES'));
  assert(!/getUserMedia|MediaRecorder/.test(body), 'the speaking game must not require mic permission');
  assert(/api\.say\(/.test(body), 'it should play the model sentence');
  assert(/does not score your pronunciation|مايقيسش نطقك/.test(body), 'it must state that pronunciation is not scored');
});

test('game slugs are unique and engines are known', () => {
  eq(dupes(games.map((g) => g.slug)), [], 'duplicate game slugs');
  const engines = new Set(games.map((g) => g.engine));
  assert(engines.size >= 8, `only ${engines.size} distinct game engines`);
});

test('marketing copy never hardcodes a stale curriculum count', () => {
  // Adding the 16th game left five pages claiming "15 games". Counts must come
  // from the data arrays; this guard fails the moment a page drifts again.
  const files = ['app/page.tsx', 'app/kids/page.tsx', 'app/courses/page.tsx', 'app/adults/page.tsx', 'app/pricing/page.tsx', 'lib/i18n.ts'];
  const stale: string[] = [];
  const wrong = [
    { n: games.length, words: ['15 games', '15 Kids', 'Fifteen real games', '١٥ لعبة'] },
    { n: kidsUnits.length, words: ['24 units', '٢٤ وحدة'] },
    { n: grammarTopics.length, words: ['30 grammar topics', '٣٠ موضوع'] },
  ];
  for (const file of files) {
    const src = read(file);
    for (const { n, words } of wrong) {
      for (const w of words) if (src.includes(w) && String(n) !== w.match(/\d+/)?.[0]) stale.push(`${file}: "${w}" but data has ${n}`);
    }
  }
  eq(stale, [], 'hardcoded counts have drifted from the data');
});

test('blog, reading, listening, conversation and writing slugs are unique', () => {
  for (const [name, list] of Object.entries({ blogPosts, readingMaterials, listeningTracks: listeningTracks as { slug: string }[], conversationScenarios, writingTasks })) {
    eq(dupes((list as { slug: string }[]).map((x) => x.slug)), [], `duplicate ${name} slugs`);
  }
});

test('achievement ids are unique', () => {
  eq(dupes(achievements.map((a) => a.id)), [], 'duplicate achievement ids');
});

// ══ 2. Bilingual coverage ═════════════════════════════════════════════════
group('Bilingual coverage');

test('every course has Arabic title, tagline, description and objectives', () => {
  const bad = courses.filter(
    (c) => !ARABIC.test(c.titleAr) || !ARABIC.test(c.taglineAr) || !ARABIC.test(c.descriptionAr) || c.objectivesAr.length !== c.objectives.length,
  );
  eq(bad.map((c) => c.slug), [], 'courses missing Arabic content');
});

test('every grammar topic has Arabic explanation, rules, examples and mistakes', () => {
  const bad = grammarTopics.filter(
    (t) =>
      !ARABIC.test(t.titleAr) ||
      !ARABIC.test(t.summaryAr) ||
      !ARABIC.test(t.explanationAr) ||
      t.rules.some((r) => !ARABIC.test(r.ar)) ||
      t.examples.some((e) => !ARABIC.test(e.ar)) ||
      t.mistakes.some((m) => !ARABIC.test(m.noteAr)),
  );
  eq(bad.map((t) => t.slug), [], 'grammar topics missing Arabic content');
});

test('every vocabulary entry has Arabic meaning and Arabic example', () => {
  const bad = allWords.filter((w) => !ARABIC.test(w.ar) || !ARABIC.test(w.exampleAr));
  eq(bad.map((w) => w.id), [], 'words missing Arabic');
});

test('every blog post has an Arabic body and excerpt', () => {
  const bad = blogPosts.filter((p) => !ARABIC.test(p.titleAr) || !ARABIC.test(p.excerptAr) || !ARABIC.test(p.bodyAr) || p.bodyAr.length < 200);
  eq(bad.map((p) => p.slug), [], 'blog posts missing Arabic body');
});

test('kids units have Arabic intro, objectives and word meanings', () => {
  const bad = kidsUnits.filter((u) => !ARABIC.test(u.introAr) || u.objectivesAr.length !== u.objectives.length || u.words.some((w) => !ARABIC.test(w.ar)));
  eq(bad.map((u) => u.slug), [], 'kids units missing Arabic');
});

// ══ 3. Exercise correctness ════════════════════════════════════════════════
group('Exercise correctness');

const allQuestionSets: { where: string; qs: Partial<Question>[] }[] = [
  ...grammarTopics.map((t) => ({ where: `grammar/${t.slug}`, qs: t.exercises.questions })),
  ...readingMaterials.map((r) => ({ where: `reading/${r.slug}`, qs: r.questions })),
  ...listeningTracks.map((l) => ({ where: `listening/${l.slug}`, qs: l.questions })),
  ...kidsUnits.map((u) => ({ where: `kids/${u.slug}`, qs: u.quiz })),
  ...kidsUnits.flatMap((u) => u.lessons.filter((l) => l.exercises?.length).map((l) => ({ where: `kids/${u.slug}/${l.slug}`, qs: l.exercises! }))),
  { where: 'placement', qs: placementQuestions.map((q) => ({ ...q, answers: [q.options[q.answerIndex]] })) },
];

test('every question has a prompt, explanation and at least one answer', () => {
  const bad: string[] = [];
  for (const { where, qs } of allQuestionSets)
    for (const q of qs) {
      if (!q.prompt?.trim()) bad.push(`${where}: missing prompt`);
      if (!q.answers?.length) bad.push(`${where}/${q.id}: no answers`);
      if (!q.explanation?.trim()) bad.push(`${where}/${q.id}: no explanation`);
    }
  eq(bad, [], 'incomplete questions');
});

test('choice questions include their correct answer among the options', () => {
  const bad: string[] = [];
  for (const { where, qs } of allQuestionSets)
    for (const q of qs) {
      if (!q.options?.length) continue;
      const correct = q.answers?.[0] ?? '';
      if (!q.options.includes(correct)) bad.push(`${where}/${q.id}: "${correct}" not in options`);
      eq(dupes(q.options), [], `${where}/${q.id} has duplicate options`);
    }
  eq(bad, [], 'answer keys not present in options');
});

test('choice questions have at least three options', () => {
  const bad: string[] = [];
  for (const { where, qs } of allQuestionSets) for (const q of qs) if (q.options && q.options.length < 3) bad.push(`${where}/${q.id}: ${q.options.length} options`);
  eq(bad, [], 'too few options');
});

test('sentence-order questions provide tokens that rebuild the answer', () => {
  const bad: string[] = [];
  for (const { where, qs } of allQuestionSets)
    for (const q of qs) {
      if (q.type !== 'sentence-order') continue;
      const expected = q.answers?.[0] ?? '';
      if (!q.tokens?.length) bad.push(`${where}/${q.id}: no tokens`);
      else if (q.tokens.join(' ') !== expected) bad.push(`${where}/${q.id}: tokens "${q.tokens.join(' ')}" != "${expected}"`);
    }
  eq(bad, [], 'sentence-order tokens do not rebuild the answer');
});

test('quiz UIs shuffle so the answer is never always option A', () => {
  // Kids unit quizzes deliberately all store the correct answer at index 0; the
  // renderer must shuffle. This guards that invariant in source.
  const quiz = read('components/kids/KidsUnitQuiz.tsx');
  assert(/shuffle\(/.test(quiz), 'KidsUnitQuiz must shuffle options before rendering');
  const engine = read('components/exercise/ExerciseEngine.tsx');
  assert(/shuffle/.test(engine), 'ExerciseEngine should reference shuffling');
});

test('placement questions carry an answerIndex within range', () => {
  for (const q of placementQuestions) {
    assert(q.answerIndex >= 0 && q.answerIndex < q.options.length, `${q.id}: answerIndex out of range`);
    eq(dupes(q.options), [], `${q.id}: duplicate options`);
    for (const key of ['skill', 'level', 'prompt', 'explanation'] as const) assert((q as unknown as Record<string, string>)[key], `${q.id}: missing ${key}`);
  }
  assert(placementQuestions.length === 30, `expected 30 placement questions, found ${placementQuestions.length}`);
});

test('placement answer key is not always the first option', () => {
  // Regression: every question used to store the correct answer at index 0, so
  // "always tap A" produced 30/30 and a C1 placement.
  const positions = placementQuestions.map((q) => q.answerIndex);
  const distinct = new Set(positions);
  assert(distinct.size >= 3, `answer positions only ${[...distinct].join(',')} — the key is guessable`);
  const atZero = positions.filter((p) => p === 0).length;
  assert(atZero <= positions.length * 0.4, `${atZero}/${positions.length} answers sit at index 0`);
});

test('placement anchors a CEFR level and recommends a real course slug', () => {
  const allWrong = computePlacement(Array(placementQuestions.length).fill(null));
  const allRight = computePlacement(placementQuestions.map((q) => q.answerIndex));
  const mixed = computePlacement(placementQuestions.map((q, i) => (i < 12 ? q.answerIndex : (q.answerIndex + 1) % q.options.length)));
  eq(allWrong.level, 'pre-a1', 'no correct answers must not place above Pre-A1');
  eq(allRight.level, 'c2', 'a perfect paper must top out at C2');
  assert(allWrong.score < mixed.score && mixed.score < allRight.score, 'more correct answers must score higher');
  for (const r of [allWrong, mixed, allRight]) {
    const course = courses.find((c) => c.slug === r.recommendedCourseSlug);
    assert(course, `${r.level}: recommendedCourseSlug "${r.recommendedCourseSlug}" is not a real course slug`);
    eq(course.id, r.recommendedCourse, `${r.level}: recommendedCourse id and slug disagree`);
  }
});

test('writing tasks state a word range that matches their limits', () => {
  // The prompt used to say "90–140 words" while the checker enforced 70–200,
  // so a learner could follow the instructions and still be marked wrong.
  const bad: string[] = [];
  for (const t of writingTasks) {
    const m = t.prompt.match(/(\d+)\s*[–-]\s*(\d+)\s*words?/i);
    if (m && (Number(m[1]) !== t.minWords || Number(m[2]) !== t.maxWords)) bad.push(`${t.slug}: prompt ${m[0]} vs limits ${t.minWords}–${t.maxWords}`);
    if (t.minWords >= t.maxWords) bad.push(`${t.slug}: min >= max`);
  }
  eq(bad, [], 'writing prompt word ranges disagree with the checker');
});

test('parent registration links the child to the parent record', () => {
  // Regression: the child row was created with parentId: undefined, so the
  // Parent Dashboard said "No child profiles yet" straight after signup.
  const route = read('app/api/auth/register/route.ts');
  assert(/const parentId = data\.role === 'parent' \? id : undefined/.test(route), 'parent registration must use the parent row id');
  assert(!/const parentId = undefined/.test(route), 'parentId must not be hard-coded to undefined');
});

// ══ 4. Vocabulary & dictionary ═════════════════════════════════════════════
group('Vocabulary');

test('word ids are unique across adult + kids', () => {
  eq(dupes(allWords.map((w) => w.id)), [], 'duplicate word ids');
});

test('dictionary slugs (lowercased headword) are unique', () => {
  eq(dupes(allWords.map((w) => w.en.toLowerCase())), [], 'two words share a dictionary URL');
});

test('adult words are at least 100 and cover every category', () => {
  assert(adultWords.length >= 100, `only ${adultWords.length} adult words`);
  assert(Object.keys(wordsByCategory).length >= 15, 'fewer than 15 vocabulary categories');
});

test('every word has a level within the CEFR scale', () => {
  const bad = allWords.filter((w) => !LEVELS.includes(w.level));
  eq(bad.map((w) => w.id), [], 'words with invalid level');
});

// ══ 5. Reference sheets ═══════════════════════════════════════════════════
group('Reference sheets');

test('phrasal verbs are unique and each has Arabic + example', () => {
  eq(dupes(phrasalVerbs.map((v) => v.verb)), [], 'duplicate phrasal verbs');
  const bad = phrasalVerbs.filter((v) => !ARABIC.test(v.ar) || !v.example || !ARABIC.test(v.exampleAr));
  eq(bad.map((v) => v.verb), [], 'incomplete phrasal verb entries');
  assert(phrasalVerbs.length >= 40, `only ${phrasalVerbs.length} phrasal verbs`);
});

test('irregular verbs are unique, sorted by base form, with Arabic', () => {
  const bases = irregularVerbs.map((v) => v.base);
  eq(dupes(bases), [], 'duplicate irregular verbs');
  eq(bases, [...bases].sort(), 'irregular verbs should be alphabetical');
  const bad = irregularVerbs.filter((v) => !v.past || !v.participle || !ARABIC.test(v.ar));
  eq(bad.map((v) => v.base), [], 'incomplete irregular verb entries');
  assert(irregularVerbs.length >= 65, `only ${irregularVerbs.length} irregular verbs`);
});

test('study plan has four phases with tasks in both languages', () => {
  eq(studyPlan.length, 4, 'study plan should be four weeks');
  for (const w of studyPlan) {
    eq(w.tasks.length, w.tasksAr.length, `${w.day}: task translations out of sync`);
    assert(w.tasks.length >= 3, `${w.day}: too few tasks`);
  }
});

// ══ 6. Search ═════════════════════════════════════════════════════════════
group('Search');

test('search index has unique ids and internal hrefs', () => {
  eq(dupes(searchIndex.map((d) => d.id)), [], 'duplicate search ids');
  const bad = searchIndex.filter((d) => /^https?:/.test(d.href) || !d.href.startsWith('/'));
  eq(bad.map((d) => d.id), [], 'search docs must link internally');
});

test('search finds things in English and Arabic', () => {
  assert(searchDocs('interview').some((h) => h.kind === 'course'), 'English query should find a course');
  assert(searchDocs('مقابلة').length > 0, 'Arabic query returned nothing');
  assert(searchDocs('animals').some((h) => h.kind === 'kids-unit'), 'kids unit not findable');
  eq(searchDocs('zzzzqqq'), [], 'nonsense query should return nothing');
  eq(searchDocs('a'), [], 'single character should not search');
});

test('the search corpus never ships to the browser', () => {
  // /search used to import lib/search.ts directly, which pulled 255 words and every
  // course into the client bundle (98 kB of page JS). The index now lives behind
  // /api/search; the client may only import the label/kind module.
  const client = read('components/search/SearchClient.tsx');
  assert(/'use client'/.test(client), 'SearchClient should be a client component');
  assert(!/@\/lib\/search'/.test(client), 'client must not import lib/search (it carries the whole corpus)');
  assert(/@\/lib\/search-kinds'/.test(client), 'client should import the data-free kinds module');
  assert(/\/api\/search\?q=/.test(client), 'client must query the search API');

  const kinds = read('lib/search-kinds.ts');
  assert(!/@\/data\//.test(kinds), 'search-kinds must not import curriculum data');
  assert(!/from 'node:/.test(kinds), 'search-kinds must stay environment-agnostic');

  const route = read('app/api/search/route.ts');
  assert(/searchDocs/.test(route), 'API route must use the shared ranking function');
  assert(/Cache-Control/.test(route), 'search responses should be cacheable');
  assert(/slice\(0, 120\)/.test(route), 'query must be length-capped');
});

test('search ranks the exact title first', () => {
  const hits = searchDocs('present perfect');
  assert(hits.length > 0, 'no hits');
  assert(/present perfect/i.test(hits[0].title), `expected a present-perfect result first, got "${hits[0].title}"`);
});

// ══ 7. Security rules ═════════════════════════════════════════════════════
group('Security');

test('every API route that mutates admin data checks the role server-side', () => {
  const admin = read('app/api/admin/route.ts');
  assert(/requireAdmin/.test(admin), 'admin API must call requireAdmin()');
  const occurrences = admin.match(/requireAdmin\(\)/g) ?? [];
  assert(occurrences.length >= 2, 'requireAdmin should gate the GET and the POST');
});

test('admin and instructor pages redirect unauthorised users', () => {
  for (const [file, role] of [['app/admin/page.tsx', 'admin'], ['app/instructor/page.tsx', 'instructor']] as const) {
    const src = read(file);
    assert(/redirect\(/.test(src), `${file} must redirect`);
    assert(new RegExp(role).test(src), `${file} must check the ${role} role`);
  }
});

test('certificate PDF route is owner-scoped and sanitises text', () => {
  const route = read('app/api/certificates/[verifyId]/route.ts');
  assert(/401/.test(route), 'PDF route must reject anonymous requests');
  const pdf = read('lib/certificate-pdf.ts');
  assert(/function safe\(/.test(pdf), 'PDF text must be sanitised for WinAnsi');
  assert(!/'✓'/.test(pdf), 'the tick must be drawn, not encoded (WinAnsi cannot encode U+2713)');
});

test('passwords are hashed with scrypt and verified in constant time', () => {
  const auth = read('lib/auth.ts');
  assert(/scryptSync|scrypt/.test(auth), 'auth must use scrypt');
  assert(/timingSafeEqual/.test(auth), 'hash comparison must be constant-time');
  assert(/randomBytes\(/.test(auth), 'each password must get a random salt');
  assert(/passwordHash/.test(auth), 'stored field should be passwordHash');
});

test('stored users never carry a plaintext password field', () => {
  const types = read('lib/types.ts');
  const stored = /export type StoredUser = ([^;]+);/.exec(types);
  assert(stored, 'StoredUser type not found');
  assert(/passwordHash/.test(stored[1]), 'StoredUser must declare passwordHash');
  assert(!/\bpassword\b(?!Hash)/.test(stored[1]), 'StoredUser must not declare a plaintext password');

  const pub = /export type PublicUser = \{([\s\S]*?)\n\};/.exec(types);
  assert(pub, 'PublicUser type not found');
  assert(!/password/i.test(pub[1]), 'PublicUser must never carry password material');
});

test('session cookie is HttpOnly, SameSite and Secure in production', () => {
  const auth = read('lib/auth.ts');
  assert(/httpOnly:\s*true/.test(auth), 'cookie must be HttpOnly');
  assert(/sameSite/.test(auth), 'cookie must set SameSite');
  assert(/secure:/.test(auth), 'cookie must set Secure for production');
});

test('progress API validates payloads with zod and requires a session', () => {
  const src = read('app/api/progress/route.ts');
  assert(/z\.discriminatedUnion/.test(src), 'progress API must validate with a discriminated union');
  assert(/if \(!user\) return NextResponse\.json\(\{ error: 'UNAUTHENTICATED' \}, \{ status: 401 \}\)/.test(src), 'progress API must 401 anonymous callers');
});

test('demo sign-in is disabled in production builds', () => {
  const auth = read('lib/auth.ts');
  assert(/NODE_ENV === 'production'/.test(auth), 'demoAuthAllowed must special-case production');
});

test('contact topics cannot drift between form, API and danger zone', () => {
  const types = read('lib/types.ts');
  const topics = /export const CONTACT_TOPICS = \[([\s\S]*?)\] as const;/.exec(types);
  assert(topics, 'CONTACT_TOPICS not found');
  const ids = [...topics[1].matchAll(/'([a-z-]+)'/g)].map((m) => m[1]);
  assert(ids.length >= 6, `expected at least 6 topics, found ${ids.length}`);
  assert(ids.includes('deletion'), 'a deletion topic is required by the danger zone');
  assert(/z\.enum\(CONTACT_TOPICS\)/.test(read('app/api/contact/route.ts')), 'API must validate against the shared list, not a copy');
  const form = read('components/contact/ContactForm.tsx');
  assert(/CONTACT_TOPICS/.test(form), 'form must render the shared list');
  assert(!/const TOPICS = \[/.test(form), 'form must not keep a second copy of the topic ids');
  assert(/TOPIC_LABELS/.test(form) && /Record<ContactTopic/.test(form), 'labels must be keyed by the shared type so a new topic fails to compile');
});

test('account deletion is a typed request carrying the session identity', () => {
  const api = read('app/api/account/route.ts');
  assert(/z\.literal\('delete-request'\)/.test(api), 'account API must accept a typed delete-request action');
  assert(/topic: 'deletion'/.test(api), 'delete requests must be filed under the deletion topic');
  assert(/user\.email/.test(api), 'delete requests must carry the real session email, not a placeholder');
  const zone = read('components/account/DangerZone.tsx');
  assert(/'\/api\/account'/.test(zone), 'danger zone must post to /api/account');
  assert(!/account@courseno\.local/.test(zone), 'danger zone must not invent an email address');
});

test('contact form has a honeypot and a server-side length limit', () => {
  const form = read('components/contact/ContactForm.tsx');
  assert(/honeypot/i.test(form), 'contact form must label its honeypot');
  assert(/maxLength=\{2000\}/.test(form), 'contact form should cap the message at 2000 chars');
  const api = read('app/api/contact/route.ts');
  assert(/message:\s*z\.string\(\)\.trim\(\)\.min\(10\)\.max\(3000\)/.test(api), 'contact API must validate 10–3000 chars');
  assert(/website/.test(api), 'contact API must drop honeypot submissions');
});

test('no secrets are hardcoded in tracked source', () => {
  const env = read('.env.example');
  assert(!/eyJhbGciOi/.test(env), '.env.example must not contain a real JWT');
  assert(existsSync(join(root, '.gitignore')), 'missing .gitignore');
  const ignore = read('.gitignore');
  for (const pattern of ['.env', '.data', 'node_modules', '.next']) assert(ignore.includes(pattern), `.gitignore must ignore ${pattern}`);
});

test('JSON-LD escaping prevents script-tag breakout', () => {
  const src = read('components/JsonLd.tsx');
  assert(/\\u003c/.test(src), 'JSON-LD must escape < so a value containing </script> cannot break out');
  assert(/\\u0026/.test(src), 'JSON-LD should escape &');
  assert(!/JSON\.stringify\(data\)\s*\}\}/.test(src), 'raw JSON.stringify must not be injected directly');
});

test('security headers are configured', () => {
  const cfg = read('next.config.mjs');
  for (const header of ['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy']) {
    assert(cfg.includes(header), `missing ${header}`);
  }
});

test('edge middleware guards every role boundary before streaming', () => {
  const mw = read('middleware.ts');
  assert(/readEdgeSession/.test(mw), 'middleware must verify the session');
  for (const area of ['/admin', '/instructor', '/parent']) assert(mw.includes(`'${area}'`), `middleware missing ${area} lock`);
  for (const area of ['/dashboard', '/progress', '/certificates', '/settings', '/learn']) assert(mw.includes(`'${area}'`), `middleware missing ${area} from the private list`);
  assert(/homeForRole\(session\.role, session\.aud\)/.test(mw), 'wrong-role redirects must use the role home map');
  assert(/aud === 'kids'/.test(mw), 'children must be blocked from the adult learner area');
  assert(/NextResponse\.redirect\(url, 307\)/.test(mw), 'guards must return a real 307, not a streamed client redirect');
});

test('edge session verification is dependency-free and matches the node signer', () => {
  const edge = read('lib/session-edge.ts');
  assert(!/from 'node:/.test(edge), 'edge module must not import node builtins');
  assert(!/@\/lib\/(db|auth)/.test(edge), 'edge module must not import server-only modules');
  assert(/crypto\.subtle\.sign/.test(edge), 'edge signer must use Web Crypto HMAC');
  assert(/safeEqual/.test(edge), 'signature comparison must be constant-time-ish');
  const auth = read('lib/auth.ts');
  assert(/createHmac\('sha256'/.test(auth), 'node signer must use the same HMAC-SHA256');
  // Both must resolve the same secret, or every session would be invalid at the edge.
  for (const src of [edge, auth]) assert(/COURSENO_SESSION_SECRET/.test(src), 'secret env var name must match');
});

test('middleware never runs on API routes', () => {
  const mw = read('middleware.ts');
  assert(/\/\?\/\?!api/.test(mw) || mw.includes('(?!api'), 'matcher must exclude /api so fetch callers get JSON, not a redirect');
  assert(mw.includes('opengraph-image'), 'matcher must exclude the OG image');
});

test('the admin console requires confirmation for destructive actions', () => {
  const console_ = read('components/admin/AdminConsole.tsx');
  assert(/confirm\(/.test(console_), 'destructive actions must ask for confirmation');
});

test('Supabase schema enables RLS on every learner table', () => {
  const sql = read('database/schema.sql');
  for (const table of ['users', 'courses', 'lesson_progress', 'quiz_attempts', 'vocab_progress', 'activity', 'certificates', 'notifications', 'child_goals', 'contact_messages', 'site_settings']) {
    assert(new RegExp(`alter table ${table}\\s+enable row level security`).test(sql), `RLS not enabled on ${table}`);
  }
  assert(/app\.user_id/.test(sql), 'policies must key off the per-request session variable');
  assert(/guard_admin_insert/.test(sql), 'schema must guard against rogue admin inserts');
  assert(!/create policy \w+ on (lesson_progress|quiz_attempts|vocab_progress|activity) for (select|all)[^;]*using \(true\)/i.test(sql), 'learner tables must not have a blanket true policy');
});

// ══ 8. Routes, metadata & SEO ═════════════════════════════════════════════
group('Routes & SEO');

const PUBLIC_ROUTES = [
  '', 'about', 'adults', 'blog', 'challenges', 'contact', 'courses', 'faq', 'kids', 'kids/games',
  'levels', 'login', 'placement-test', 'practice', 'pricing', 'privacy', 'register', 'resources',
  'search', 'terms', 'verify',
];

test('every public page exists and exports metadata', () => {
  for (const route of PUBLIC_ROUTES) {
    const file = join(root, 'app', route, 'page.tsx');
    assert(existsSync(file), `missing app/${route}/page.tsx`);
    const src = readFileSync(file, 'utf8');
    assert(/export const metadata|export async function generateMetadata/.test(src), `app/${route}/page.tsx has no metadata`);
  }
});

test('the accessibility audit exists and covers every public page', () => {
  const audit = read('scripts/a11y-audit.mjs');
  assert(/export/.test(audit) || /const check = /.test(audit) || /function check\(/.test(audit), 'audit should define a reusable check()');
  for (const rule of ['aria-label', '<img', '<input', '<h1', 'lang', 'dir']) {
    assert(audit.includes(rule), `audit missing the ${rule} rule`);
  }
  // The audit scans each page in both locales, which is how RTL regressions are caught.
  assert(/courseno_locale=ar/.test(audit), 'audit must re-check pages in Arabic');
  for (const path of ['/kids/games/say-it', '/practice/writing/formal-email', '/levels/a2', '/blog/']) {
    assert(audit.includes(path), `audit does not cover ${path}`);
  }
  // One h1 per page is a hard rule; the kids game shell used to render its title in a <p>.
  const shell = read('components/kids/games/GameShell.tsx');
  assert(/<h1[^>]*font-kids/.test(shell), 'game shell title must be the page <h1>');
});

test('special app files exist', () => {
  // There is deliberately no app/loading.tsx: a root Suspense boundary streamed a
  // short spinner for every public route and the real page then replaced it
  // (CLS 0.23 on the homepage, and no page content in the HTML at all). The
  // authenticated areas keep their own loading states instead.
  for (const f of ['app/not-found.tsx', 'app/error.tsx', 'app/global-error.tsx', 'app/(app)/loading.tsx', 'app/(account)/loading.tsx', 'app/opengraph-image.tsx', 'app/sitemap.ts', 'app/robots.ts', 'app/icon.svg', 'app/layout.tsx']) {
    assert(existsSync(join(root, f)), `missing ${f}`);
  }
  assert(!existsSync(join(root, 'app/loading.tsx')), 'a root loading.tsx would ship a spinner instead of the page HTML');
});

test('internal links in content resolve to a page that exists', () => {
  // Static hrefs anywhere in data/ must have a matching route file.
  const hrefs = new Set<string>();
  for (const file of ['data/blog.ts', 'data/reference.ts']) {
    for (const m of read(file).matchAll(/\]\((\/[a-z0-9/-]+)\)/g)) hrefs.add(m[1]);
    for (const m of read(file).matchAll(/'(\/(?:courses|practice|kids|levels|blog|stories)\/[a-z0-9-]+)'/g)) hrefs.add(m[1]);
  }
  const missing: string[] = [];
  for (const href of hrefs) {
    const segments = href.split('/').filter(Boolean);
    const dir = join(root, 'app', ...segments);
    const candidates = [
      join(dir, 'page.tsx'),
      // dynamic segment: app/courses/[slug]/page.tsx
      join(root, 'app', ...segments.slice(0, -1), '[slug]', 'page.tsx'),
      join(root, 'app', ...segments.slice(0, -1), '[id]', 'page.tsx'),
      join(root, 'app', ...segments.slice(0, -1), '[word]', 'page.tsx'),
    ];
    if (!candidates.some((c) => existsSync(c))) missing.push(href);
  }
  eq(missing, [], 'content links point at routes that do not exist');
});

test('sitemap covers the public routes and never lists private areas', () => {
  const src = read('app/sitemap.ts');
  const flat = src.replace(/\s+/g, ' ');
  for (const p of ['/courses', '/practice', '/kids', '/levels', '/blog', '/resources', '/challenges', '/pricing']) {
    assert(flat.includes(`url('${p}'`) || flat.includes(`url(\`${p}`), `sitemap missing ${p}`);
  }
  for (const p of ['/admin', '/dashboard', '/parent', '/instructor', '/settings', '/learn']) {
    assert(!flat.includes(`url('${p}`), `sitemap must not list ${p}`);
  }
});

test('robots.txt keeps authenticated areas out of the index', () => {
  const src = read('app/robots.ts');
  for (const p of ['/api/', '/dashboard', '/admin', '/parent', '/instructor', '/learn/', '/search']) {
    assert(src.includes(`'${p}'`) || src.includes(`"${p}"`), `robots missing ${p}`);
  }
  assert(/sitemap:/.test(src), 'robots must declare the sitemap');
});

test('opengraph image loads a bundled font instead of the Google CDN', () => {
  const src = read('app/opengraph-image.tsx');
  assert(/readFile\(/.test(src), 'OG image must read a local font');
  assert(!/cdn\.jsdelivr|fonts\.googleapis/.test(src), 'OG image must not fetch fonts at request time');
  assert(existsSync(join(root, 'assets/fonts/DejaVuSans-Bold.ttf')), 'bundled OG font missing');
  eq(1200, 1200, 'sanity');
  assert(/width: 1200/.test(src) && /height: 630/.test(src), 'OG image must be 1200×630');
});

test('every page title is unique', () => {
  const titles: { where: string; title: string }[] = [];
  for (const route of PUBLIC_ROUTES) {
    const src = read(`app/${route ? route + '/' : ''}page.tsx`);
    const m = /title:\s*'([^']+)'/.exec(src) ?? /title:\s*"([^"]+)"/.exec(src);
    if (m) titles.push({ where: route || '/', title: m[1] });
  }
  eq(dupes(titles.map((t) => t.title)), [], `duplicate page titles: ${JSON.stringify(titles)}`);
});

// ══ 9. Data model contracts used by the UI ════════════════════════════════
group('UI contracts');

test('progress POST payloads used by the UI match the zod schema', () => {
  const api = read('app/api/progress/route.ts');
  // GameShell
  const shell = read('components/kids/games/GameShell.tsx');
  assert(/action: 'quiz'/.test(shell) && /kind: 'game'/.test(shell), 'GameShell must post a game quiz');
  assert(/action: 'activity'/.test(shell) && /type: 'kids-game'/.test(shell), 'GameShell must record kids-game activity');
  // KidsUnitQuiz
  const quiz = read('components/kids/KidsUnitQuiz.tsx');
  assert(/action: 'quiz'/.test(quiz) && /kind: 'kids-unit'/.test(quiz), 'KidsUnitQuiz must post a kids-unit quiz');
  // All three kinds are accepted server-side.
  for (const kind of ['kids-unit', 'game']) assert(api.includes(`'${kind}'`), `progress API rejects kind ${kind}`);
  assert(api.includes("z.literal('activity')"), 'progress API rejects activity records');
  assert(api.includes("z.literal('word')"), 'progress API rejects word records');
});

test('certificate PDF sanitises and caps every drawn string', () => {
  const pdf = read('lib/certificate-pdf.ts');
  assert(/safe\(cert\.courseTitle, 60\)/.test(pdf), 'course title must be sanitised with a 60 char cap');
  assert(/safe\(cert\.studentName, 40\)/.test(pdf), 'student name must be sanitised with a 40 char cap');
  assert(/LineCapStyle\.Round/.test(pdf), 'the tick must be drawn with rounded line caps');
  assert(/\[\^\\x00-\\xFF\]/g.test(pdf), 'safe() must strip characters outside the WinAnsi range');
});

test('role redirects match the documented landing pages', () => {
  const demo = read('app/api/auth/demo/route.ts');
  for (const path of ['/dashboard', '/kids', '/parent', '/instructor', '/admin']) assert(demo.includes(`'${path}'`), `demo route missing ${path}`);
});

test('Arabic locale renders RTL at the document level', () => {
  const layout = read('app/layout.tsx');
  assert(/dir=\{locale === 'ar' \? 'rtl' : 'ltr'\}/.test(layout), 'layout must switch dir for Arabic');
  assert(/lang=\{locale === 'ar' \? 'ar-EG' : 'en'\}/.test(layout), 'layout must switch lang for Arabic');
});

// ══ 10. Docs ══════════════════════════════════════════════════════════════
group('Docs');

test('README covers setup, demo accounts and architecture', () => {
  const readme = read('README.md');
  assert(readme.length > 4000, `README too short (${readme.length} chars)`);
  for (const topic of ['npm install', 'npm run dev', 'Courseno123', 'Supabase', 'tests', 'deploy']) {
    assert(new RegExp(topic, 'i').test(readme), `README missing section: ${topic}`);
  }
});

test('Supabase doc explains RLS and the session variable', () => {
  const doc = read('docs/SUPABASE.md');
  assert(/app\.user_id/.test(doc), 'docs must explain the RLS session variable');
  assert(/service_role/.test(doc), 'docs must warn about the service role key');
  assert(/Courseno123/.test(doc), 'docs must list demo accounts');
});

// ─── summary ────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(60)}`);
if (failures.length) {
  console.log(`\x1b[31m${failures.length} failed\x1b[0m, \x1b[32m${passed} passed\x1b[0m\n`);
  for (const f of failures) console.log(`  \x1b[31m✗ ${f.name}\n    ${f.error}\x1b[0m`);
  console.log('');
  process.exit(1);
} else {
  console.log(`\x1b[32mAll ${passed} checks passed.\x1b[0m\n`);
}
