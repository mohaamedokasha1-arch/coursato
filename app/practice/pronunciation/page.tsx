import { PageHeader } from '@/components/ui';
import { PronunciationLab } from '@/components/speaking/PronunciationLab';
import { adultWords } from '@/data/vocabulary';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Pronunciation Lab — IPA, Syllables, Stress & Minimal Pairs',
  description: 'Study English sounds with syllable breakdowns, word stress, IPA and minimal-pair contrast drills. Audio via your browser voice; no fake pronunciation scoring.',
  path: '/practice/pronunciation',
});

const MINIMAL_PAIRS = [
  { a: 'ship', b: 'sheep', ipaA: '/ʃɪp/', ipaB: '/ʃiːp/', note: 'Short /ɪ/ vs long /iː/', noteAr: 'قصير /ɪ/ مقابل طويل /iː/' },
  { a: 'live', b: 'leave', ipaA: '/lɪv/', ipaB: '/liːv/', note: 'Short /ɪ/ vs long /iː/', noteAr: 'قصير /ɪ/ مقابل طويل /iː/' },
  { a: 'cut', b: 'cat', ipaA: '/kʌt/', ipaB: '/kæt/', note: '/ʌ/ vs /æ/', noteAr: '/ʌ/ مقابل /æ/' },
  { a: 'think', b: 'sink', ipaA: '/θɪŋk/', ipaB: '/sɪŋk/', note: '/θ/ vs /s/', noteAr: '/θ/ مقابل /s/' },
  { a: 'three', b: 'tree', ipaA: '/θriː/', ipaB: '/triː/', note: '/θr/ vs /tr/', noteAr: '/θr/ مقابل /tr/' },
  { a: 'walk', b: 'work', ipaA: '/wɔːk/', ipaB: '/wɜːk/', note: '/ɔː/ vs /ɜː/', noteAr: '/ɔː/ مقابل /ɜː/' },
  { a: 'bad', b: 'bed', ipaA: '/bæd/', ipaB: '/bed/', note: '/æ/ vs /e/', noteAr: '/æ/ مقابل /e/' },
  { a: 'coat', b: 'caught', ipaA: '/kəʊt/', ipaB: '/kɔːt/', note: 'diphthong vs long vowel', noteAr: 'دفتونج مقابل متحرك طويل' },
];

const STRESS_RULES = [
  { en: 'Two-syllable nouns usually stress the first syllable: TA-ble, MO-ney.', ar: 'الأسماء من مقطعين الغالب النبرة على الأول: TA-ble, MO-ney.' },
  { en: 'Two-syllable verbs usually stress the second: be-GIN, for-GET.', ar: 'الأفعال من مقطعين الغالب النبرة على التاني: be-GIN, for-GET.' },
  { en: 'Words ending in -tion, -sion, -ic stress the syllable before: infor-MA-tion, deci-SION.', ar: 'الكلمات المنتهية بـ tion/sion/ic النبرة على المقطع اللي قبلهم.' },
  { en: 'Compound nouns stress the first part: FOOT-ball, TOOTH-brush.', ar: 'الأسماء المركبة النبرة على الجزء الأول.' },
  { en: 'In sentences, stress content words (nouns, verbs, adjectives) and reduce function words.', ar: 'في الجمل بنشدّد الكلمات المهمة (اسم/فعل/صفة) وبنخفف الأدوات.' },
];

const SOUND_GROUPS = [
  { sound: '/θ/ think', tip: 'Tongue between the teeth, blow gently — no vibration.', tipAr: 'اللسان بين الأسنان وانفخ بهدوء من غير اهتزاز.', words: ['think', 'three', 'birthday', 'health', 'thank'] },
  { sound: '/ð/ this', tip: 'Like /θ/ but vibrate — the sound in “the”, “this”, “mother”.', tipAr: 'زي /θ/ بس مع اهتزاز — زي في the و this و mother.', words: ['this', 'that', 'mother', 'together', 'breathe'] },
  { sound: '/ɪ/ ship', tip: 'Short, relaxed. Lips slightly spread, jaw close.', tipAr: 'قصير مرتاح. الشفايف ممدودة شوية والفك مقفول.', words: ['ship', 'sit', 'live', 'bit', 'gym'] },
  { sound: '/iː/ sheep', tip: 'Long and tense. Smile slightly and hold the sound.', tipAr: 'طويل ومشدود. ابتسم شوية وامطط الصوت.', words: ['sheep', 'seat', 'leave', 'beat', 'team'] },
  { sound: '/æ/ cat', tip: 'Wide open jaw, tongue low and forward.', tipAr: 'الفك مفتوح واللسان منخفض وقدام.', words: ['cat', 'bad', 'apple', 'hand', 'travel'] },
  { sound: '/ʌ/ cut', tip: 'Short, central, relaxed mouth — not “a”.', tipAr: 'قصير في الوسط والفم مرتاح — مش حرف a.', words: ['cut', 'but', 'money', 'study', 'love'] },
  { sound: '/r/ red', tip: 'Tongue curls back without touching anything. No rolled r.', tipAr: 'اللسان بيتلوى للخلف من غير ما يلمس. مفيش ترقيق (rolled r).', words: ['red', 'right', 'very', 'road', 'around'] },
  { sound: '/v/ very', tip: 'Top teeth on bottom lip with voice — distinct from /w/.', tipAr: 'أسنان فوق على الشفة تحت مع صوت — مختلف عن /w/.', words: ['very', 'video', 'love', 'over', 'value'] },
];

export default async function PronunciationPage() {
  const locale = await serverLocale();
  const words = adultWords.slice(0, 40).map((w) => ({ en: w.en, ipa: w.ipa, ar: w.ar }));
  return (
    <>
      <PageHeader
        eyebrow="Pronunciation Lab"
        title={pick(locale, 'Pronunciation Lab', 'مختبر النطق')}
        text={pick(
          locale,
          'Understand how English sounds work: IPA, syllables, word stress and the minimal pairs that change meaning. Audio comes from your browser voice — we label it honestly as a fallback, not a recording studio.',
          'افهم أصوات الإنجليزي: النطق الدولي والمقاطع والنبرة والأزواج الصوتية اللي بتغير المعنى. الصوت من متصفحك — وبنوضح إنه بديل مش استوديو.',
        )}
        tone="soft"
      />
      <div className="container-x py-12 space-y-12">
        <section aria-labelledby="lab">
          <h2 id="lab" className="text-lg font-extrabold text-navy-950">{pick(locale, 'Sound-by-sound practice', 'تدريب صوت بصوت')}</h2>
          <div className="mt-3">
            <PronunciationLab sounds={SOUND_GROUPS} words={words} />
          </div>
        </section>

        <section aria-labelledby="pairs">
          <h2 id="pairs" className="text-lg font-extrabold text-navy-950">{pick(locale, 'Minimal pairs — listen for the difference', 'أزواج صوتية — اسمع الفرق')}</h2>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Two words that differ by one sound. Play both aloud and repeat until you hear the difference.', 'كلمتين مختلفين في صوت واحد. اسمع الاتنين وكرر لحد ما تسمع الفرق.')}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MINIMAL_PAIRS.map((p) => (
              <div key={p.a} className="card p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-bold text-navy-950">{p.a}</span>
                  <span className="font-mono text-[10.5px] text-ink-400">{p.ipaA}</span>
                </div>
                <div className="my-1 h-px bg-ink-100" aria-hidden />
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-bold text-navy-950">{p.b}</span>
                  <span className="font-mono text-[10.5px] text-ink-400">{p.ipaB}</span>
                </div>
                <p className="mt-2 text-[10.5px] font-semibold text-royal-700">{pick(locale, p.note, p.noteAr)}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="stress">
          <h2 id="stress" className="text-lg font-extrabold text-navy-950">{pick(locale, 'Word stress rules', 'قواعد النبرة')}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {STRESS_RULES.map((r, i) => (
              <li key={i} className="rounded-xl border border-ink-200 bg-white p-3.5">
                <p className="text-[13px] font-semibold text-navy-900">{r.en}</p>
                <p dir="rtl" className="mt-0.5 font-arabic text-[12px] text-ink-500">{r.ar}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
