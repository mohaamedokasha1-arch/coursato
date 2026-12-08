import type { PlacementQuestion } from '@/lib/types';

/**
 * English Placement Test — 30 questions across grammar, vocabulary,
 * reading and listening, ordered by CEFR difficulty.
 *
 * Scoring is real and deterministic (see lib/placement.ts):
 *  - points are weighted by difficulty band
 *  - the final score maps to a CEFR band
 *  - skill breakdown drives strengths / weaknesses
 * The test explicitly states that without speaking/writing assessment the
 * result is an *estimate*.
 */
const authoredPlacementQuestions: PlacementQuestion[] = [
  // ── Band 1: Pre-A1 → A1 (1 point each) ───────────────────────────
  { id: 'p1', skill: 'grammar', level: 'a1', prompt: 'Choose the correct sentence.', options: ['She is a teacher.', 'She are a teacher.', 'She am a teacher.', 'She be a teacher.'], answerIndex: 0, explanation: 'With she we use “is”.', promptAr: 'اختار الجملة الصحيحة. مع she بنستخدم is.' },
  { id: 'p2', skill: 'vocabulary', level: 'a1', prompt: 'Which word means a place where you buy food?', options: ['market', 'hospital', 'library', 'airport'], answerIndex: 0, explanation: 'A market is where food is sold.' },
  { id: 'p3', skill: 'grammar', level: 'a1', prompt: 'Complete: “I ___ coffee every morning.”', options: ['drink', 'drinks', 'drinking', 'drank'], answerIndex: 0, explanation: 'I + base verb in present simple.' },
  { id: 'p4', skill: 'vocabulary', level: 'a1', prompt: '“Delicious” describes…', options: ['food', 'colour', 'size', 'time'], answerIndex: 0, explanation: 'Delicious describes taste/food.' },
  { id: 'p5', skill: 'reading', level: 'a1', prompt: 'Read: “Omar is nine. He goes to school by bus.” How does Omar go to school?', passage: 'Omar is nine. He goes to school by bus.', options: ['By bus', 'By car', 'On foot', 'By train'], answerIndex: 0, explanation: 'The text says by bus.' },
  { id: 'p6', skill: 'listening', level: 'a1', prompt: 'Listen to the audio: what time does the speaker wake up?', audioText: 'I wake up at seven o’clock every morning.', options: ['7', '6', '8', '9'], answerIndex: 0, explanation: 'The speaker says seven o’clock.' },

  // ── Band 2: A1 → A2 (2 points each) ──────────────────────────────
  { id: 'p7', skill: 'grammar', level: 'a2', prompt: 'Complete: “They ___ to Alexandria last summer.”', options: ['went', 'go', 'gone', 'have gone'], answerIndex: 0, explanation: 'Finished past time → past simple.' },
  { id: 'p8', skill: 'grammar', level: 'a2', prompt: 'Choose the correct question.', options: ['Where do you live?', 'Where you live?', 'Where do you lives?', 'Where living you?'], answerIndex: 0, explanation: 'Question word + do + subject + base verb.' },
  { id: 'p9', skill: 'vocabulary', level: 'a2', prompt: 'A “receipt” is…', options: ['proof of payment', 'a kind of food', 'a place', 'a greeting'], answerIndex: 0, explanation: 'A receipt proves payment.' },
  { id: 'p10', skill: 'vocabulary', level: 'a2', prompt: 'Choose the best word: “The soup tastes ___.”', options: ['delicious', 'deliciously', 'deliciousness', 'deliciousing'], answerIndex: 0, explanation: 'Adjective after taste verbs.' },
  { id: 'p11', skill: 'reading', level: 'a2', prompt: 'Read: “Dina works in a small shop. She starts at nine and finishes at five. On Fridays she finishes at two.” When does Dina finish on Fridays?', passage: 'Dina works in a small shop. She starts at nine and finishes at five. On Fridays she finishes at two.', options: ['At 2', 'At 5', 'At 9', 'At 7'], answerIndex: 0, explanation: 'The text says she finishes at two on Fridays.' },
  { id: 'p12', skill: 'listening', level: 'a2', prompt: 'Listen: what did the customer order?', audioText: 'Can I have a coffee and a cheese sandwich, please?', options: ['Coffee and a cheese sandwich', 'Tea and cake', 'Juice and toast', 'Only a sandwich'], answerIndex: 0, explanation: 'The customer orders coffee and a cheese sandwich.' },

  // ── Band 3: B1 (3 points each) ───────────────────────────────────
  { id: 'p13', skill: 'grammar', level: 'b1', prompt: 'Complete: “She has lived here ___ 2019.”', options: ['since', 'for', 'from', 'during'], answerIndex: 0, explanation: 'Since + starting point.' },
  { id: 'p14', skill: 'grammar', level: 'b1', prompt: 'Complete: “If I ___ more time, I would travel more.”', options: ['had', 'have', 'will have', 'would have'], answerIndex: 0, explanation: 'Second conditional: if + past simple.' },
  { id: 'p15', skill: 'grammar', level: 'b1', prompt: 'Complete: “The report ___ by Sara yesterday.”', options: ['was written', 'wrote', 'is writing', 'has wrote'], answerIndex: 0, explanation: 'Past passive: was + past participle.' },
  { id: 'p16', skill: 'vocabulary', level: 'b1', prompt: 'Choose the best word: “Meeting the deadline is my ___.”', options: ['responsibility', 'responsible', 'responsibly', 'response'], answerIndex: 0, explanation: 'We need a noun here.' },
  { id: 'p17', skill: 'vocabulary', level: 'b1', prompt: '“I am exhausted” means…', options: ['very tired', 'very happy', 'very hungry', 'very angry'], answerIndex: 0, explanation: 'Exhausted = extremely tired.' },
  { id: 'p18', skill: 'reading', level: 'b1', prompt: 'Read: “The museum opens at ten, but the ticket office closes at four. Visitors can stay until six.” What time does the ticket office close?', passage: 'The museum opens at ten, but the ticket office closes at four. Visitors can stay until six.', options: ['4', '6', '10', 'Seven'], answerIndex: 0, explanation: 'The ticket office closes at four.' },
  { id: 'p19', skill: 'listening', level: 'b1', prompt: 'Listen to the announcement: which gate should passengers use?', audioText: 'This is the final call for flight MS 405 to Rome. The flight is now boarding at gate fourteen.', options: ['Gate 14', 'Gate 40', 'Gate 4', 'Gate 15'], answerIndex: 0, explanation: 'Boarding is at gate fourteen.' },

  // ── Band 4: B2 (4 points each) ───────────────────────────────────
  { id: 'p20', skill: 'grammar', level: 'b2', prompt: 'Complete: “By the time we arrived, the film ___.”', options: ['had started', 'started', 'has started', 'starts'], answerIndex: 0, explanation: 'Earlier past action → past perfect.' },
  { id: 'p21', skill: 'grammar', level: 'b2', prompt: 'Report: “I will call you.” → She said she ___ call me.', options: ['would', 'will', 'can', 'did'], answerIndex: 0, explanation: 'will → would in reported speech.' },
  { id: 'p22', skill: 'grammar', level: 'b2', prompt: 'Complete: “You ___ have told me earlier — I was worried.”', options: ['should', 'must', 'can', 'might'], answerIndex: 0, explanation: 'should have + V3 = criticism about the past.' },
  { id: 'p23', skill: 'vocabulary', level: 'b2', prompt: 'Choose the best word: “The instructions were ___ — nobody understood them.”', options: ['ambiguous', 'generous', 'delicious', 'punctual'], answerIndex: 0, explanation: 'Ambiguous = unclear / open to two meanings.' },
  { id: 'p24', skill: 'reading', level: 'b2', prompt: 'Read: “Although the company reported higher revenue, profit fell because costs rose faster than sales.” Why did profit fall?', passage: 'Although the company reported higher revenue, profit fell because costs rose faster than sales.', options: ['Costs grew faster than sales', 'Sales fell', 'Revenue dropped', 'The company closed'], answerIndex: 0, explanation: 'The cause is given explicitly: costs rose faster than sales.' },
  { id: 'p25', skill: 'listening', level: 'b2', prompt: 'Listen: what is the hardest part of the candidate’s project?', audioText: 'The hardest part was getting agreement from departments that had different priorities.', options: ['Getting agreement across departments', 'Writing the report', 'Training new staff', 'Finding a team'], answerIndex: 0, explanation: 'The candidate names departmental agreement as hardest.' },

  // ── Band 5: C1–C2 (5 points each) ────────────────────────────────
  { id: 'p26', skill: 'grammar', level: 'c1', prompt: 'Choose the correct inversion.', options: ['Seldom do we see such talent.', 'Seldom we see such talent.', 'Seldom we do see such talent.', 'Seldom seeing we such talent.'], answerIndex: 0, explanation: 'Negative adverbial at the front requires inversion.' },
  { id: 'p27', skill: 'vocabulary', level: 'c1', prompt: '“Resilient” most nearly means…', options: ['able to recover quickly', 'easily offended', 'very wealthy', 'hard to understand'], answerIndex: 0, explanation: 'Resilient = recovers well from difficulty.' },
  { id: 'p28', skill: 'reading', level: 'c1', prompt: 'Read: “The evidence is more nuanced than headlines suggest: tools may increase task switching, yet users often develop compensating strategies.” The author’s position is…', passage: 'The evidence is more nuanced than headlines suggest: tools may increase task switching, yet users often develop compensating strategies.', options: ['The reality is more complex than simple claims', 'Digital tools are harmless', 'Digital tools have destroyed concentration', 'Research is worthless'], answerIndex: 0, explanation: 'The author emphasises nuance and complexity.' },
  { id: 'p29', skill: 'grammar', level: 'c2', prompt: 'Complete: “___ the report, she went home.”', options: ['Having finished', 'Finish', 'Finished she', 'She finishing'], answerIndex: 0, explanation: 'A perfect participle clause shows an earlier completed action.' },
  { id: 'p30', skill: 'vocabulary', level: 'c2', prompt: '“Ubiquitous” means…', options: ['present everywhere', 'rarely available', 'very expensive', 'poorly written'], answerIndex: 0, explanation: 'Ubiquitous = found everywhere.' },
];

/**
 * Options are authored with the correct answer first for readability, which is a
 * real scoring bug if rendered verbatim: a learner who always taps the first
 * option scored 30/30 and was placed at C1. This rotates each question's options
 * by a fixed, question-specific offset and re-points `answerIndex` at the
 * correct option — deterministic (same order on the server, in tests and on a
 * re-render) but no longer guessable, and it distributes the key across all four
 * positions.
 *
 * `answerIndex` stays the source of truth everywhere else, so nothing that reads
 * the questions needs to change.
 */
const ROTATION_OFFSETS = [1, 2, 3, 1, 2, 3, 0, 1, 2, 3, 1, 0, 2, 3, 1, 0, 2, 1, 3, 0, 2, 3, 1, 0, 3, 2, 1, 0, 3, 2];

export const placementQuestions: PlacementQuestion[] = authoredPlacementQuestions.map((q, i) => {
  const offset = ROTATION_OFFSETS[i % ROTATION_OFFSETS.length] % q.options.length;
  if (offset === 0) return q;
  const correct = q.options[q.answerIndex];
  const rotated = [...q.options.slice(offset), ...q.options.slice(0, offset)];
  return { ...q, options: rotated, answerIndex: rotated.indexOf(correct) };
});

/** How many options sit in each position — used by the test suite to prove the
 *  rotation really spreads the key. */
export const placementAnswerPositions = placementQuestions.map((q) => q.answerIndex);

export const PLACEMENT_MAX_SCORE = placementQuestions.reduce((sum, q, i) => {
  const weight = i < 6 ? 1 : i < 12 ? 2 : i < 19 ? 3 : i < 25 ? 4 : 5;
  return sum + weight;
}, 0);

export function placementWeight(index: number) {
  return index < 6 ? 1 : index < 12 ? 2 : index < 19 ? 3 : index < 25 ? 4 : 5;
}

