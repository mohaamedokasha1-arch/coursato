import type { ListeningTrack } from '@/lib/types';

/**
 * Listening tracks. Local audio is generated at runtime with the browser
 * SpeechSynthesis voice when available (clearly labelled as a fallback);
 * every track also has a full transcript so the exercise is never blocked.
 */
export const listeningTracks: ListeningTrack[] = [
  {
    id: 'listen-morning',
    slug: 'morning-routine',
    title: 'My Morning Routine',
    titleAr: 'روتين صباحي',
    level: 'a1',
    kind: 'monologue',
    minutes: 2,
    lines: [
      { speaker: 'Narrator', text: 'I wake up at seven o’clock every morning.', textAr: 'بصحى الساعة سبعة كل صبح.' },
      { speaker: 'Narrator', text: 'I brush my teeth and wash my face.', textAr: 'بغسل سناني وأغسل وشي.' },
      { speaker: 'Narrator', text: 'Then I eat bread, cheese and an apple for breakfast.', textAr: 'بعدين باكل عيش وجبنة وتفاحة في الفطار.' },
      { speaker: 'Narrator', text: 'I go to work by bus at eight.', textAr: 'بروح الشغل بالأتوبيس الساعة تمانية.' },
      { speaker: 'Narrator', text: 'I always drink water before I leave the house.', textAr: 'دايمًا بشرب مية قبل ما أخرج من البيت.' },
    ],
    questions: [
      { id: 'lm1', type: 'multiple-choice', prompt: 'What time does the speaker wake up?', options: ['Seven', 'Eight', 'Six', 'Nine'], answers: ['Seven'], explanation: '“I wake up at seven o’clock”.', explanationAr: '«بصحى الساعة سبعة».' },
      { id: 'lm2', type: 'multiple-choice', prompt: 'What does the speaker eat for breakfast?', options: ['Bread, cheese and an apple', 'Eggs and tea', 'Rice and fish', 'Only coffee'], answers: ['Bread, cheese and an apple'], explanation: 'The speaker lists bread, cheese and an apple.' },
      { id: 'lm3', type: 'multiple-choice', prompt: 'How does the speaker go to work?', options: ['By bus', 'By car', 'On foot', 'By train'], answers: ['By bus'], explanation: '“I go to work by bus”.' },
    ],
  },
  {
    id: 'listen-cafe',
    slug: 'at-the-cafe',
    title: 'At the Café',
    titleAr: 'في الكافيه',
    level: 'a2',
    kind: 'dialogue',
    minutes: 3,
    lines: [
      { speaker: 'Waiter', text: 'Good morning! What can I get you?', textAr: 'صباح الخير! أقدملك إيه؟' },
      { speaker: 'Customer', text: 'Can I have a coffee and a cheese sandwich, please?', textAr: 'ممكن قهوة وساندوتش جبنة لو سمحت؟' },
      { speaker: 'Waiter', text: 'Of course. Would you like sugar with the coffee?', textAr: 'طبعًا. تحب سكر مع القهوة؟' },
      { speaker: 'Customer', text: 'No sugar, thank you. How much is it?', textAr: 'من غير سكر، شكرًا. بكام؟' },
      { speaker: 'Waiter', text: 'It is forty pounds. You can pay at the counter.', textAr: 'بأربعين جنيه. تقدر تدفع على الكاشير.' },
    ],
    questions: [
      { id: 'lc1', type: 'multiple-choice', prompt: 'What did the customer order?', options: ['Coffee and a cheese sandwich', 'Tea and a cake', 'Juice and toast', 'Water only'], answers: ['Coffee and a cheese sandwich'], explanation: 'The customer orders a coffee and a cheese sandwich.' },
      { id: 'lc2', type: 'multiple-choice', prompt: 'How does the customer want the coffee?', options: ['Without sugar', 'With two sugars', 'With milk', 'Extra hot'], answers: ['Without sugar'], explanation: '“No sugar, thank you.”' },
      { id: 'lc3', type: 'multiple-choice', prompt: 'How much is the order?', options: ['40 pounds', '14 pounds', '50 pounds', '20 pounds'], answers: ['40 pounds'], explanation: 'The waiter says forty pounds.' },
    ],
  },
  {
    id: 'listen-announcement-airport',
    slug: 'airport-announcement',
    title: 'Airport Announcement',
    titleAr: 'إعلان في المطار',
    level: 'b1',
    kind: 'monologue',
    minutes: 2,
    lines: [
      { speaker: 'Announcement', text: 'Good afternoon, passengers. This is the final call for flight MS 405 to Rome.', textAr: 'مساء الخير يا مسافرين. ده النداء الأخير لرحلة MS 405 إلى روما.' },
      { speaker: 'Announcement', text: 'The flight is now boarding at gate fourteen.', textAr: 'الرحلة بتصعد الآن من بوابة أربعتاشر.' },
      { speaker: 'Announcement', text: 'Please have your passport and boarding pass ready.', textAr: 'من فضلك جهز جواز السفر وبطاقة الصعود.' },
      { speaker: 'Announcement', text: 'Passengers with small children may board first.', textAr: 'المسافرون مع أطفال صغار ممكن يصعدوا الأول.' },
    ],
    questions: [
      { id: 'la1', type: 'multiple-choice', prompt: 'Which flight is being called?', options: ['MS 405', 'MS 450', 'MS 504', 'MS 415'], answers: ['MS 405'], explanation: 'The announcement says MS 405.' },
      { id: 'la2', type: 'multiple-choice', prompt: 'Which gate should passengers go to?', options: ['Gate 14', 'Gate 40', 'Gate 4', 'Gate 15'], answers: ['Gate 14'], explanation: 'Boarding is at gate fourteen.' },
      { id: 'la3', type: 'multiple-choice', prompt: 'Who may board first?', options: ['Passengers with small children', 'Business travellers', 'Everyone at once', 'Only the crew'], answers: ['Passengers with small children'], explanation: 'The announcement says passengers with small children may board first.' },
    ],
  },
  {
    id: 'listen-customer-service',
    slug: 'customer-service-call',
    title: 'A Customer Service Call',
    titleAr: 'مكالمة خدمة عملاء',
    level: 'b1',
    kind: 'dialogue',
    minutes: 4,
    lines: [
      { speaker: 'Agent', text: 'Good morning, thank you for calling Nova Store. How can I help?', textAr: 'صباح الخير، شكرًا لاتصالك بنوفا ستور. أقدر أساعدك إزاي؟' },
      { speaker: 'Customer', text: 'Hello. I ordered a laptop last week, but the delivery is late.', textAr: 'أهلًا. عملت أوردر لابتوب الأسبوع اللي فات، لكن التوصيل اتأخر.' },
      { speaker: 'Agent', text: 'I am sorry about that. Can I have your order number, please?', textAr: 'أنا آسف على ده. ممكن رقم الأوردر لو سمحت؟' },
      { speaker: 'Customer', text: 'Yes, it is NS-88214.', textAr: 'أيوة، رقمه إن إس-٨٨٢١٤.' },
      { speaker: 'Agent', text: 'Thank you. I can see a delay at our warehouse. It will arrive on Thursday.', textAr: 'شكرًا. باين عندنا تأخير في المخزن. هيوصل الخميس.' },
      { speaker: 'Customer', text: 'Thursday is too late. I need it before Wednesday.', textAr: 'الخميس متأخر أوي. محتاجه قبل الأربع.' },
      { speaker: 'Agent', text: 'I understand. I will upgrade you to express delivery at no extra cost.', textAr: 'فهمت. هحولك للتوصيل السريع بدون تكلفة إضافية.' },
      { speaker: 'Customer', text: 'That would be great. Thank you.', textAr: 'ده هيبقى ممتاز. شكرًا ليك.' },
    ],
    questions: [
      { id: 'lcs1', type: 'multiple-choice', prompt: 'What is the customer’s problem?', options: ['A late delivery', 'A broken laptop', 'A wrong price', 'A missing password'], answers: ['A late delivery'], explanation: 'The laptop delivery is late.' },
      { id: 'lcs2', type: 'multiple-choice', prompt: 'What does the agent offer?', options: ['Express delivery at no extra cost', 'A full refund', 'A free second laptop', 'A discount coupon'], answers: ['Express delivery at no extra cost'], explanation: 'The agent upgrades the delivery for free.' },
      { id: 'lcs3', type: 'multiple-choice', prompt: 'When does the customer need the laptop?', options: ['Before Wednesday', 'On Thursday', 'Next month', 'Tomorrow morning'], answers: ['Before Wednesday'], explanation: '“I need it before Wednesday.”' },
    ],
  },
  {
    id: 'listen-dictation',
    slug: 'dictation-starter',
    title: 'Dictation: Everyday Sentences',
    titleAr: 'إملاء: جمل يومية',
    level: 'a2',
    kind: 'dictation',
    minutes: 5,
    lines: [
      { speaker: 'Dictation', text: 'I would like a glass of water.', textAr: 'عايز كوباية مية.' },
      { speaker: 'Dictation', text: 'She works at a hospital in Cairo.', textAr: 'هي بتشتغل في مستشفى في القاهرة.' },
      { speaker: 'Dictation', text: 'We are meeting at half past six.', textAr: 'هنقابل الساعة ستة والنص.' },
      { speaker: 'Dictation', text: 'Please send me the report by Friday.', textAr: 'من فضلك ابعتلي التقرير قبل الجمعة.' },
    ],
    transcriptNote: 'Dictation mode hides the transcript until you check your answer.',
    questions: [
      { id: 'ld1', type: 'fill-blank', prompt: 'Type: “I ___ like a glass of water.”', answers: ['would'], explanation: '“I would like” is the polite form for requests.', explanationAr: 'I would like هي الصيغة المؤدبة للطلب.', hint: 'Polite request word.' },
      { id: 'ld2', type: 'fill-blank', prompt: 'Type the missing word: “She works ___ a hospital.”', answers: ['at'], explanation: 'We work “at” an institution.', explanationAr: 'بنستخدم at مع المؤسسات.', hint: 'A place preposition.' },
      { id: 'ld3', type: 'fill-blank', prompt: 'Type the missing word: “We are meeting at half ___ six.”', answers: ['past'], explanation: 'Half past six = 6:30.', explanationAr: 'half past six = 6:30.', hint: 'After the hour.' },
    ],
  },
  {
    id: 'listen-interview',
    slug: 'job-interview-listening',
    title: 'Listening: A Job Interview',
    titleAr: 'استماع: مقابلة عمل',
    level: 'b2',
    kind: 'dialogue',
    minutes: 5,
    lines: [
      { speaker: 'Interviewer', text: 'So, tell me about a project you are proud of.', textAr: 'احكيلي عن مشروع إنت فخور بيه.' },
      { speaker: 'Candidate', text: 'Last year I led a small team that redesigned our onboarding process.', textAr: 'السنة اللي فاتت قودت فريق صغير أعاد تصميم عملية تأهيل الموظفين الجدد.' },
      { speaker: 'Interviewer', text: 'What was the result?', textAr: 'إيه كانت النتيجة؟' },
      { speaker: 'Candidate', text: 'We cut the time from five days to two, and new staff reported much higher confidence.', textAr: 'قللنا الوقت من خمس أيام ليومين، والموظفين الجدد قالوا إن ثقتهم بقت أعلى بكتير.' },
      { speaker: 'Interviewer', text: 'What was the hardest part?', textAr: 'إيه كان أصعب جزء؟' },
      { speaker: 'Candidate', text: 'Getting agreement from departments that had different priorities.', textAr: 'أصعب حاجة كانت إقناع أقسام أولوياتها مختلفة.' },
      { speaker: 'Interviewer', text: 'How did you handle that?', textAr: 'اتعاملت مع ده إزاي؟' },
      { speaker: 'Candidate', text: 'I ran a short workshop so every team could explain its concerns early, before we finalised the design.', textAr: 'عملت ورشة قصيرة كل فريق يشرح قلقه بدري قبل ما نثبت التصميم.' },
    ],
    questions: [
      { id: 'li1', type: 'multiple-choice', prompt: 'What did the candidate lead?', options: ['An onboarding redesign', 'A sales campaign', 'A hiring freeze', 'A factory move'], answers: ['An onboarding redesign'], explanation: 'The candidate led a redesign of onboarding.' },
      { id: 'li2', type: 'multiple-choice', prompt: 'How much did they cut the time?', options: ['From five days to two', 'From two days to one', 'From ten to five', 'From a week to a day'], answers: ['From five days to two'], explanation: 'Time went from five days to two.' },
      { id: 'li3', type: 'multiple-choice', prompt: 'What was the hardest part?', options: ['Getting agreement across departments', 'Writing the report', 'Training new staff', 'Finding a team'], answers: ['Getting agreement across departments'], explanation: 'Different departmental priorities made agreement hard.' },
      { id: 'li4', type: 'multiple-choice', prompt: 'How did the candidate solve it?', options: ['Ran an early workshop', 'Escalated to the CEO', 'Ignored the concerns', 'Delayed the project'], answers: ['Ran an early workshop'], explanation: 'A workshop surfaced concerns early.' },
    ],
  },
  {
    id: 'listen-kids-words',
    slug: 'kids-word-listening',
    title: 'Listen and Choose: Kids Words',
    titleAr: 'اسمع واختار: كلمات الأطفال',
    level: 'pre-a1',
    kind: 'vocabulary',
    minutes: 2,
    lines: [
      { speaker: 'Coco', text: 'Listen! I say a word, you pick the picture.', textAr: 'اسمع! أنا بقول كلمة وإنت تختار الصورة.' },
      { speaker: 'Coco', text: 'Cat. The cat says meow.', textAr: 'Cat. القطة بتقول مياو.' },
      { speaker: 'Coco', text: 'Apple. Apples are red or green.', textAr: 'Apple. التفاح أحمر أو أخضر.' },
      { speaker: 'Coco', text: 'Sun. The sun is yellow and bright.', textAr: 'Sun. الشمس صفرا ومنورة.' },
    ],
    questions: [
      { id: 'lkw1', type: 'multiple-choice', prompt: '🐱 Which word matches the picture?', options: ['cat', 'dog', 'cow', 'cup'], answers: ['cat'], explanation: 'The picture shows a cat.', explanationAr: 'الصورة قطة.' },
      { id: 'lkw2', type: 'multiple-choice', prompt: '🍎 Which word matches the picture?', options: ['apple', 'ball', 'egg', 'girl'], answers: ['apple'], explanation: 'The picture is an apple.', explanationAr: 'الصورة تفاحة.' },
      { id: 'lkw3', type: 'multiple-choice', prompt: '☀️ Which word matches the picture?', options: ['sun', 'moon', 'star', 'hat'], answers: ['sun'], explanation: 'The picture is the sun.', explanationAr: 'الصورة الشمس.' },
    ],
  },
];

export const listeningBySlug = Object.fromEntries(listeningTracks.map((t) => [t.slug, t]));
