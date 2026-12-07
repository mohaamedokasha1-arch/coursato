import type { KidsUnit, Question } from '@/lib/types';
import { kidsWordsByCategory, kidsWords } from '@/data/vocabulary-kids';
import { shuffle } from '@/lib/utils';

/**
 * COURSENO Kids — 25 complete learning units.
 * Every unit has: intro, objectives, vocabulary with Arabic, sentences,
 * a printable lesson plan, 5 activities and a 5-question quiz.
 */

type UnitSpec = {
  n: number;
  slug: string;
  title: string;
  titleAr: string;
  emoji: string;
  ageGroup: KidsUnit['ageGroup'];
  color: string;
  intro: string;
  introAr: string;
  objectives: string[];
  objectivesAr: string[];
  sentences: [string, string][];
  grammarTip?: [string, string];
  quiz: { p: string; o: string[]; a: number; e: string; ea: string }[];
};

const specs: UnitSpec[] = [
  {
    n: 1, slug: 'alphabet', title: 'The Alphabet A–Z', titleAr: 'الحروف الإنجليزية A–Z', emoji: '🔤', ageGroup: '4-6', color: 'royal',
    intro: 'Meet the 26 letters and one friendly word for each letter.',
    introAr: 'اتعرف على الـ ٢٦ حرف وكلمة صديقة لكل حرف.',
    objectives: ['Say the alphabet in order', 'Recognise capital and small letters', 'Name one word for each letter'],
    objectivesAr: ['تقول الحروف بالترتيب', 'تفرّق بين الحرف الكبير والصغير', 'تسمّي كلمة لكل حرف'],
    sentences: [['A, B, C, D, E…', 'A, B, C, D, E…'], ['L is for lion.', 'حرف L لكلمة lion.'], ['My name starts with S.', 'اسمي بيبدأ بحرف S.']],
    grammarTip: ['Letters are always spoken with their sound: /eɪ/ for A, /biː/ for B.', 'الحروف بتتنطق بصوتها: /eɪ/ للحرف A و /biː/ للحرف B.'],
    quiz: [
      { p: 'Which letter comes after C?', o: ['D', 'B', 'E', 'A'], a: 0, e: 'The order is A, B, C, D.', ea: 'الترتيب هو A, B, C, D.' },
      { p: 'Which word starts with L?', o: ['lion', 'apple', 'ball', 'zebra'], a: 0, e: 'Lion starts with L.', ea: 'كلمة lion بتبدأ بحرف L.' },
      { p: 'Which is a capital letter?', o: ['M', 'm', 'q', 'r'], a: 0, e: 'Capital letters are big: A B C M.', ea: 'الحروف الكبيرة بتتكتب كده: A B C M.' },
      { p: 'How many letters are in the English alphabet?', o: ['26', '24', '20', '30'], a: 0, e: 'English has 26 letters.', ea: 'الإنجليزي فيه ٢٦ حرف.' },
      { p: 'Which letter is the last one?', o: ['Z', 'Y', 'X', 'W'], a: 0, e: 'The alphabet ends with Z.', ea: 'الحروف بتخلص بحرف Z.' },
    ],
  },
  {
    n: 2, slug: 'phonics', title: 'Phonics & Letter Sounds', titleAr: 'الأصوات وأصوات الحروف', emoji: '🔊', ageGroup: '4-6', color: 'mint',
    intro: 'Learn how letters sound together — sh, ch, th and short vowel sounds.',
    introAr: 'اتعلم إزاي الحروف بتطلع مع بعض — sh, ch, th وأصوات الحروف المتحركة القصيرة.',
    objectives: ['Hear the difference between short and long vowels', 'Read simple CVC words', 'Join sounds to make words'],
    objectivesAr: ['تسمع الفرق بين الحرف المتحرك القصير والطويل', 'تقرأ كلمات بسيطة', 'توصل الأصوات وتكوّن كلمات'],
    sentences: [['Sh — ship, sheep, shop.', 'sh — ship, sheep, shop.'], ['Ch — chair, cheese, chicken.', 'ch — chair, cheese, chicken.'], ['The cat sat on the mat.', 'القطة قعدت على السجادة.']],
    grammarTip: ['Short a = /æ/ in cat; long a = /eɪ/ in cake.', 'الـ a القصيرة = /æ/ في cat، والطويلة = /eɪ/ في cake.'],
    quiz: [
      { p: 'Which word begins with the /ʃ/ sound?', o: ['ship', 'chip', 'tip', 'zip'], a: 0, e: '“Ship” starts with sh /ʃ/.', ea: 'كلمة ship بتبدأ بصوت sh.' },
      { p: 'Which word has a short “a” sound?', o: ['cat', 'cake', 'name', 'late'], a: 0, e: '“Cat” has the short /æ/ sound.', ea: 'كلمة cat فيها صوت a قصير.' },
      { p: 'Which word rhymes with “bat”?', o: ['cat', 'dog', 'cup', 'sun'], a: 0, e: 'Bat and cat rhyme.', ea: 'bat و cat بيتقافّوا.' },
      { p: 'Choose the word with “ch”.', o: ['chair', 'share', 'shop', 'ship'], a: 0, e: 'Chair begins with ch.', ea: 'كلمة chair بتبدأ بحرفين ch.' },
      { p: 'How many sounds are in “sun”?', o: ['3', '2', '4', '1'], a: 0, e: 's-u-n = three sounds.', ea: 's-u-n = تلات أصوات.' },
    ],
  },
  {
    n: 3, slug: 'numbers', title: 'Numbers 1–100', titleAr: 'الأرقام ١–١٠٠', emoji: '🔢', ageGroup: '4-6', color: 'sun',
    intro: 'Count, read and write numbers all the way to one hundred.',
    introAr: 'اعدّ واقرأ واكتب الأرقام لحد مية.',
    objectives: ['Count 1–20 confidently', 'Recognise tens: 30, 40, 50…', 'Use numbers in real sentences'],
    objectivesAr: ['تعدّ من ١ لـ ٢٠ بثقة', 'تتعرف على العشرات', 'تستخدم الأرقام في جمل حقيقية'],
    sentences: [['I am seven years old.', 'عندي سبع سنين.'], ['There are ten apples.', 'فيه عشر تفاحات.'], ['My phone number has eleven digits.', 'رقم تليفوني فيه حداشر رقم.']],
    grammarTip: ['Use plural nouns after numbers bigger than one: two cats, five books.', 'بعد الأرقام أكبر من واحد بنستخدم جمع: two cats, five books.'],
    quiz: [
      { p: 'What comes after 9?', o: ['10', '8', '11', '12'], a: 0, e: 'Nine then ten.', ea: 'تسعة وبعدها عشرة.' },
      { p: 'How do you write 12?', o: ['twelve', 'twenteen', 'twelv', 'onety-two'], a: 0, e: '12 = twelve.', ea: '١٢ = twelve.' },
      { p: 'How many fingers are on two hands?', o: ['10', '8', '12', '5'], a: 0, e: 'Five on each hand = ten.', ea: 'خمسة في كل إيد = عشرة.' },
      { p: 'Which number is bigger?', o: ['40', '14', '4', '22'], a: 0, e: 'Forty is bigger than fourteen.', ea: 'أربعين أكبر من أربعتاشر.' },
      { p: 'Complete: “I have ___ eyes.”', o: ['two', 'ten', 'five', 'one'], a: 0, e: 'People have two eyes.', ea: 'الإنسان عنده عينين.' },
    ],
  },
  {
    n: 4, slug: 'colors', title: 'Colours', titleAr: 'الألوان', emoji: '🎨', ageGroup: '4-6', color: 'coral',
    intro: 'Red, blue, green, yellow and more — describe the world around you.',
    introAr: 'أحمر وأزرق وأخضر وأصفر وأكتر — اوصف العالم حواليك.',
    objectives: ['Name 8 colours', 'Use “is” + colour', 'Ask “What colour is it?”'],
    objectivesAr: ['تسمّي ٨ ألوان', 'تستخدم is + اللون', 'تسأل What colour is it?'],
    sentences: [['The apple is red.', 'التفاحة حمرا.'], ['My shoes are white.', 'جزمتي بيضا.'], ['What colour is your bag?', 'شنطتك لونها إيه؟']],
    grammarTip: ['Colours come before the noun: a blue car.', 'اللون بيجي قبل الاسم: a blue car.'],
    quiz: [
      { p: 'What colour is the sun?', o: ['yellow', 'blue', 'green', 'black'], a: 0, e: 'The sun appears yellow.', ea: 'الشمس بتبان صفرا.' },
      { p: 'What colour is grass?', o: ['green', 'red', 'purple', 'white'], a: 0, e: 'Grass is green.', ea: 'النجيلة خضرا.' },
      { p: 'Complete: “The sky is ___.”', o: ['blue', 'yellow', 'brown', 'black'], a: 0, e: 'The sky is blue.', ea: 'السماء زرقا.' },
      { p: 'Mix red and yellow — you get…', o: ['orange', 'green', 'purple', 'pink'], a: 0, e: 'Red + yellow = orange.', ea: 'أحمر + أصفر = برتقالي.' },
      { p: 'Which colour is dark?', o: ['black', 'white', 'yellow', 'pink'], a: 0, e: 'Black is the darkest colour.', ea: 'الأسود أغمق لون.' },
    ],
  },
  {
    n: 5, slug: 'shapes', title: 'Shapes', titleAr: 'الأشكال', emoji: '🔷', ageGroup: '4-6', color: 'grape',
    intro: 'Circles, squares, triangles and stars are everywhere.',
    introAr: 'الدايرة والمربع والمثلث والنجمة موجودين في كل مكان.',
    objectives: ['Name 6 shapes', 'Find shapes in everyday objects', 'Say how many sides a shape has'],
    objectivesAr: ['تسمّي ٦ أشكال', 'تلاقي أشكال في الحاجات اليومية', 'تقول عدد أضلاع الشكل'],
    sentences: [['A circle has no sides.', 'الدايرة ملهاش أضلاع.'], ['A triangle has three sides.', 'المثلث ليه تلات أضلاع.'], ['The window is a rectangle.', 'الشباك مستطيل.']],
    grammarTip: ['Use “a” before singular shapes: a star, a circle.', 'بنستخدم a قبل الشكل المفرد: a star, a circle.'],
    quiz: [
      { p: 'How many sides does a triangle have?', o: ['3', '4', '5', '0'], a: 0, e: 'Tri = three.', ea: 'Tri يعني تلاتة.' },
      { p: 'Which shape is round?', o: ['circle', 'square', 'triangle', 'rectangle'], a: 0, e: 'A circle is round.', ea: 'الدايرة مدورة.' },
      { p: 'A square has ___ sides.', o: ['4', '3', '2', '6'], a: 0, e: 'A square has four equal sides.', ea: 'المربع ليه أربع أضلاع متساوية.' },
      { p: 'Which shape is on a football?', o: ['circle', 'star', 'heart', 'triangle'], a: 0, e: 'Football patterns use circles and pentagons.', ea: 'الكورة فيها دواير.' },
      { p: 'A star has ___ points.', o: ['5', '3', '4', '6'], a: 0, e: 'The classic star has five points.', ea: 'النجمة الكلاسيكية ليها خمس رؤوس.' },
    ],
  },
  {
    n: 6, slug: 'animals', title: 'Animals', titleAr: 'الحيوانات', emoji: '🐘', ageGroup: '4-6', color: 'mint',
    intro: 'Farm animals, wild animals and the sounds they make.',
    introAr: 'حيوانات المزرعة والحيوانات البرية والأصوات اللي بتعملها.',
    objectives: ['Name 12 animals', 'Use “can” for abilities', 'Describe size and colour'],
    objectivesAr: ['تسمّي ١٢ حيوان', 'تستخدم can للقدرات', 'توصف الحجم واللون'],
    sentences: [['The bird can fly.', 'الطير بيطير.'], ['A cow gives milk.', 'البقرة بتدي لبن.'], ['Elephants are very big.', 'الفيلة كبيرة جدًا.']],
    grammarTip: ['“Can” + verb with no “to”: A fish can swim.', 'can + الفعل من غير to.'],
    quiz: [
      { p: 'Which animal can fly?', o: ['bird', 'fish', 'cow', 'horse'], a: 0, e: 'Birds fly.', ea: 'الطيور بتطير.' },
      { p: 'Which animal gives us milk?', o: ['cow', 'lion', 'tiger', 'monkey'], a: 0, e: 'Cows give milk.', ea: 'البقر بتدي لبن.' },
      { p: 'Which animal is the biggest?', o: ['elephant', 'cat', 'dog', 'bird'], a: 0, e: 'Elephants are the largest land animals.', ea: 'الفيل أكبر حيوان بري.' },
      { p: 'Where does a fish live?', o: ['in water', 'in a tree', 'in a house', 'in a car'], a: 0, e: 'Fish live in water.', ea: 'السمك بيعيش في الماء.' },
      { p: 'Which animal says “meow”?', o: ['cat', 'dog', 'duck', 'sheep'], a: 0, e: 'Cats say meow.', ea: 'القطة بتقول مياو.' },
    ],
  },
  {
    n: 7, slug: 'fruits', title: 'Fruits', titleAr: 'الفواكه', emoji: '🍎', ageGroup: '4-6', color: 'coral',
    intro: 'Sweet, sour and juicy — learn the fruits of every colour.',
    introAr: 'حلو وحامض وعصير — اتعلم فواكه كل لون.',
    objectives: ['Name 8 fruits', 'Say “I like / I don’t like”', 'Use “it is” and “they are”'],
    objectivesAr: ['تسمّي ٨ فواكه', 'تقول بحب / مابحبّهاش', 'تستخدم it is و they are'],
    sentences: [['I like bananas.', 'بحب الموز.'], ['The lemon is sour.', 'الليمون حامض.'], ['Watermelons are big.', 'البطيخ كبير.']],
    grammarTip: ['Countable fruits: an apple, two mangoes.', 'الفواكه المعدودة: an apple, two mangoes.'],
    quiz: [
      { p: 'Which fruit is yellow?', o: ['banana', 'apple', 'grapes', 'watermelon'], a: 0, e: 'Bananas are yellow.', ea: 'الموز أصفر.' },
      { p: 'Which fruit is sour?', o: ['lemon', 'mango', 'banana', 'grapes'], a: 0, e: 'Lemons are sour.', ea: 'الليمون حامض.' },
      { p: 'Which fruit is green or black?', o: ['grapes', 'orange', 'banana', 'strawberry'], a: 0, e: 'Grapes can be green or black.', ea: 'العنب ممكن أخضر أو أسود.' },
      { p: 'Which fruit is red inside?', o: ['watermelon', 'lemon', 'banana', 'grapes'], a: 0, e: 'Watermelon is red inside.', ea: 'البطيخ أحمر من جوه.' },
      { p: 'Complete: “I like ___.”', o: ['apples', 'apple’s', 'an apples', 'appled'], a: 0, e: 'Plural without an article for general likes.', ea: 'بنستخدم المضاف من غير أداة.' },
    ],
  },
  {
    n: 8, slug: 'vegetables', title: 'Vegetables', titleAr: 'الخضروات', emoji: '🥕', ageGroup: '7-9', color: 'mint',
    intro: 'Grow strong with healthy vegetables — and learn their English names.',
    introAr: 'كبر وابني صحتك بالخضروات، واتعلم أسماءها بالإنجليزي.',
    objectives: ['Name 8 vegetables', 'Say what you eat and when', 'Use “some” and “a”'],
    objectivesAr: ['تسمّي ٨ خضروات', 'تقول بتاكل إيه وامتى', 'تستخدم some و a'],
    sentences: [['Carrots are good for your eyes.', 'الجزر مفيد لعينيك.'], ['I eat some salad every day.', 'بأكل شوية سلطة كل يوم.'], ['Onions make me cry.', 'البصل بيخليّني أعيّط.']],
    grammarTip: ['Uncountable-ish veg used as a mass: I like broccoli.', 'زي مابنقول I like broccoli.'],
    quiz: [
      { p: 'Which vegetable is orange?', o: ['carrot', 'tomato', 'broccoli', 'corn'], a: 0, e: 'Carrots are orange.', ea: 'الجزر برتقالي.' },
      { p: 'Which vegetable makes people cry?', o: ['onion', 'potato', 'carrot', 'corn'], a: 0, e: 'Onions release irritating gases.', ea: 'البصل بيطلع غازات تحرّق العين.' },
      { p: 'Which is green?', o: ['broccoli', 'carrot', 'tomato', 'corn'], a: 0, e: 'Broccoli is green.', ea: 'البروكلي أخضر.' },
      { p: 'Which vegetable is red?', o: ['tomato', 'potato', 'onion', 'corn'], a: 0, e: 'Tomatoes are red.', ea: 'الطماطم حمرا.' },
      { p: 'Complete: “We eat ___ with chicken.”', o: ['potatoes', 'potato’s', 'a potatoes', 'potatoed'], a: 0, e: 'Plural “potatoes” is correct.', ea: 'الجمع potatoes هو الصح.' },
    ],
  },
  {
    n: 9, slug: 'family', title: 'My Family', titleAr: 'عيلتي', emoji: '👨‍👩‍👧‍👦', ageGroup: '4-6', color: 'royal',
    intro: 'Meet the people who love you, and learn how to introduce them.',
    introAr: 'اتعرف على الناس اللي بيحبوك واتعلم تعرفهم.',
    objectives: ['Name family members', 'Use “my / his / her”', 'Introduce your family'],
    objectivesAr: ['تسمّي أفراد العيلة', 'تستخدم my / his / her', 'تعرفنا بعيلتك'],
    sentences: [['This is my mother.', 'دي أمي.'], ['My brother is nine.', 'أخويا عنده تسع سنين.'], ['Her grandmother is kind.', 'جدتها طيبة.']],
    grammarTip: ['His for boys, her for girls: his sister, her brother.', 'his للولد و her للبنت.'],
    quiz: [
      { p: 'Who is your mother’s mother?', o: ['grandmother', 'sister', 'aunt', 'baby'], a: 0, e: 'Your mother’s mother is your grandmother.', ea: 'أم أمك هي جدتك.' },
      { p: 'Complete: “___ father is a doctor.” (for a boy)', o: ['His', 'Her', 'My', 'Its'], a: 0, e: 'For a male, use “his”.', ea: 'للولد بنستخدم his.' },
      { p: 'Who is your father’s son?', o: ['brother', 'uncle', 'mother', 'grandfather'], a: 0, e: 'Your father’s son is your brother (or you).', ea: 'ابن أبوك هو أخوك.' },
      { p: 'A very young child is a…', o: ['baby', 'teacher', 'doctor', 'driver'], a: 0, e: 'A baby is a very young child.', ea: 'الطفل الصغير جدًا اسمه baby.' },
      { p: 'Choose the correct sentence.', o: ['She is my sister.', 'She is my sisters.', 'She is my a sister.', 'She are my sister.'], a: 0, e: 'Singular noun with my; “she is”.', ea: 'اسم مفرد مع my، والفعل is.' },
    ],
  },
  {
    n: 10, slug: 'body', title: 'Body Parts', titleAr: 'أجزاء الجسم', emoji: '🧍', ageGroup: '4-6', color: 'sun',
    intro: 'Head, shoulders, knees and toes — sing and learn.',
    introAr: 'راس وكتف وركبة وصباع — اتعلم وغنّي.',
    objectives: ['Name 10 body parts', 'Give simple instructions', 'Say what hurts'],
    objectivesAr: ['تسمّي ١٠ أجزاء من الجسم', 'تدّي أوامر بسيطة', 'تقول إيه اللي بيوجعك'],
    sentences: [['Touch your nose.', 'المس أنفك.'], ['I have two hands.', 'عندي إيدين.'], ['My head hurts.', 'راسي بتوجعني.']],
    grammarTip: ['Irregular plurals: foot → feet, tooth → teeth.', 'جمع شاذ: foot → feet, tooth → teeth.'],
    quiz: [
      { p: 'What do you see with?', o: ['eyes', 'ears', 'hands', 'feet'], a: 0, e: 'You see with your eyes.', ea: 'بتشوف بعينيك.' },
      { p: 'What do you hear with?', o: ['ears', 'eyes', 'nose', 'mouth'], a: 0, e: 'You hear with your ears.', ea: 'بتسمع بودانك.' },
      { p: 'What is the plural of “foot”?', o: ['feet', 'foots', 'footes', 'feets'], a: 0, e: 'Foot → feet.', ea: 'جمع foot هو feet.' },
      { p: 'You smell with your…', o: ['nose', 'hand', 'eye', 'ear'], a: 0, e: 'The nose smells.', ea: 'الأنف بيشم.' },
      { p: 'How many fingers on one hand?', o: ['5', '4', '6', '10'], a: 0, e: 'Five fingers on one hand.', ea: 'خمس صوابع في الإيد.' },
    ],
  },
  {
    n: 11, slug: 'food', title: 'Food & Drinks', titleAr: 'الأكل والشرب', emoji: '🍽️', ageGroup: '7-9', color: 'coral',
    intro: 'Breakfast, lunch and dinner — plus polite restaurant phrases.',
    introAr: 'الفطار والغدا والعشا ومعاه عبارات مطعم مؤدبة.',
    objectives: ['Name meals and drinks', 'Use “I would like”', 'Order politely'],
    objectivesAr: ['تسمّي الوجبات والمشروبات', 'تستخدم I would like', 'تطلب بأدب'],
    sentences: [['I would like some juice, please.', 'عايز عصير، لو سمحت.'], ['We have breakfast at eight.', 'بنفطر الساعة تمانية.'], ['Water is the healthiest drink.', 'المية أحسن مشروب.']],
    grammarTip: ['“Would like” is more polite than “want”.', 'would like أأدب من want.'],
    quiz: [
      { p: 'What do we call the morning meal?', o: ['breakfast', 'lunch', 'dinner', 'snack'], a: 0, e: 'Morning meal = breakfast.', ea: 'وجبة الصبح اسمها breakfast.' },
      { p: 'Complete politely: “___ like water, please.”', o: ['I would', 'I will', 'I am', 'I do'], a: 0, e: '“I would like” is polite.', ea: 'I would like أسلوب مؤدب.' },
      { p: 'Which drink is white?', o: ['milk', 'tea', 'juice', 'water'], a: 0, e: 'Milk is white.', ea: 'اللبن أبيض.' },
      { p: 'Which is a fruit drink?', o: ['orange juice', 'tea', 'coffee', 'water'], a: 0, e: 'Orange juice is a fruit drink.', ea: 'عصير البرتقال عصير فواكه.' },
      { p: '“I am thirsty.” I need…', o: ['a drink', 'a book', 'a bed', 'a pen'], a: 0, e: 'Thirsty → you need a drink.', ea: 'لو عطشان محتاج تشرب.' },
    ],
  },
  {
    n: 12, slug: 'clothes', title: 'Clothes', titleAr: 'الملابس', emoji: '👕', ageGroup: '7-9', color: 'grape',
    intro: 'What are you wearing today?',
    introAr: 'إنت لابس إيه النهاردة؟',
    objectives: ['Name clothes items', 'Use “I am wearing”', 'Describe colours and fit'],
    objectivesAr: ['تسمّي قطع الملابس', 'تستخدم I am wearing', 'توصف اللون والمقاس'],
    sentences: [['I am wearing a blue shirt.', 'لابس قميص أزرق.'], ['These shoes are too small.', 'الجزم دي صغيرة قوي.'], ['Take off your jacket.', 'اقلع جاكيتك.']],
    grammarTip: ['“Wear” is a verb; “clothes” is always plural.', 'كلمة clothes جمع دايمًا.'],
    quiz: [
      { p: 'What do you wear on your feet?', o: ['shoes', 'hat', 'shirt', 'gloves'], a: 0, e: 'Shoes go on your feet.', ea: 'الجزم في القدمين.' },
      { p: 'What do you wear on your head?', o: ['hat', 'socks', 'trousers', 'shoes'], a: 0, e: 'A hat goes on your head.', ea: 'القبعة على الراس.' },
      { p: 'Complete: “I am ___ a red shirt.”', o: ['wearing', 'wears', 'wear', 'wore'], a: 0, e: 'I am + -ing.', ea: 'I am + الفعل + ing.' },
      { p: 'What do we wear in cold weather?', o: ['a jacket', 'shorts', 'sandals', 'a swimsuit'], a: 0, e: 'A jacket keeps you warm.', ea: 'الجاكيت بيدفي.' },
      { p: 'Which are always plural in English?', o: ['trousers', 'shirt', 'hat', 'dress'], a: 0, e: 'Trousers/socks take a plural verb.', ea: 'كلمة trousers دايمًا جمع.' },
    ],
  },
  {
    n: 13, slug: 'school', title: 'School Objects', titleAr: 'أدوات المدرسة', emoji: '🎒', ageGroup: '7-9', color: 'royal',
    intro: 'Pack your school bag and learn classroom English.',
    introAr: 'جهز شنطة المدرسة واتعلم إنجليزي الفصل.',
    objectives: ['Name classroom objects', 'Follow classroom instructions', 'Ask “Can I borrow…?”'],
    objectivesAr: ['تسمّي أدوات الفصل', 'تنفذ تعليمات الفصل', 'تسأل Can I borrow؟'],
    sentences: [['Open your books, please.', 'افتحوا كتبكم لو سمحت.'], ['Can I borrow a pencil?', 'ممكن أستلف قلم رصاص؟'], ['My ruler is in my bag.', 'مسطرتي في شنطتي.']],
    grammarTip: ['Countable: a pen, two pens.', 'معدود: a pen, two pens.'],
    quiz: [
      { p: 'What do we write with?', o: ['pencil', 'ruler', 'scissors', 'bag'], a: 0, e: 'We write with a pencil or pen.', ea: 'بنكتب بقلم رصاص أو حبر.' },
      { p: 'What do we use to draw straight lines?', o: ['ruler', 'eraser', 'pencil case', 'book'], a: 0, e: 'A ruler draws straight lines.', ea: 'المسطرة بترسم خطوط مستقيمة.' },
      { p: 'Complete: “___ I borrow your eraser?”', o: ['Can', 'Do', 'Am', 'Are'], a: 0, e: 'Can I borrow…? is polite.', ea: 'Can I borrow أسلوب مؤدب.' },
      { p: 'Where do students learn?', o: ['classroom', 'kitchen', 'garage', 'garden'], a: 0, e: 'Students learn in a classroom.', ea: 'الطلاب بيتعلموا في الفصل.' },
      { p: 'What cuts paper?', o: ['scissors', 'book', 'pencil', 'bag'], a: 0, e: 'Scissors cut paper.', ea: 'المقص بيقطع الورق.' },
    ],
  },
  {
    n: 14, slug: 'toys', title: 'Toys & Play', titleAr: 'الألعاب واللعب', emoji: '🧸', ageGroup: '4-6', color: 'sun',
    intro: 'Toy names plus “Let’s…” and “Can I play?”',
    introAr: 'أسماء الألعاب ومعاها Let’s و Can I play.',
    objectives: ['Name 6 toys', 'Invite friends to play', 'Ask for permission'],
    objectivesAr: ['تسمّي ٦ ألعاب', 'تدعو أصحابك للعب', 'تطلب الإذن'],
    sentences: [['Let’s play with the ball.', 'يلا نلعب بالكرة.'], ['Can I play too?', 'ممكن ألعب أنا كمان؟'], ['My teddy is soft.', 'الدبدوب بتاعي ناعم.']],
    grammarTip: ['“Let’s + verb” makes a suggestion.', 'Let’s + الفعل اقتراح.'],
    quiz: [
      { p: 'Which toy is soft?', o: ['teddy', 'train', 'car', 'puzzle'], a: 0, e: 'A teddy is soft.', ea: 'الدبدوب ناعم.' },
      { p: 'Complete: “___ play outside!”', o: ['Let’s', 'Lets', 'Let', 'Let us to'], a: 0, e: 'Let’s + verb.', ea: 'Let’s + الفعل.' },
      { p: 'What do you do with a puzzle?', o: ['put pieces together', 'eat it', 'wear it', 'drink it'], a: 0, e: 'Puzzles are assembled from pieces.', ea: 'البازل بيتركب من قطع.' },
      { p: 'Which toy moves on tracks?', o: ['train', 'doll', 'teddy', 'ball'], a: 0, e: 'Trains move on tracks.', ea: 'القطر بيمشي على قضبان.' },
      { p: 'Ask politely to join a game.', o: ['Can I play too?', 'I play now.', 'Give me ball.', 'You stop.'], a: 0, e: 'Can I…? is polite.', ea: 'Can I…? أسلوب مؤدب.' },
    ],
  },
  {
    n: 15, slug: 'weather', title: 'Weather', titleAr: 'الجو', emoji: '🌦️', ageGroup: '7-9', color: 'sky',
    intro: 'What’s the weather like today?',
    introAr: 'الجو عامل إيه النهاردة؟',
    objectives: ['Describe weather', 'Ask “What’s the weather like?”', 'Use “It is…”'],
    objectivesAr: ['توصف الجو', 'تسأل What’s the weather like?', 'تستخدم It is'],
    sentences: [['It is sunny today.', 'الجو مشمس النهاردة.'], ['It is raining outside.', 'الدنيا بتمطر برة.'], ['Take an umbrella — it’s cloudy.', 'خد شمسية — الجو غائم.']],
    grammarTip: ['Weather uses “it is”, not “is raining” without a subject.', 'الجو بنستخدم معه it is.'],
    quiz: [
      { p: 'The sun is shining. It is…', o: ['sunny', 'rainy', 'snowy', 'windy'], a: 0, e: 'Sunshine = sunny.', ea: 'الشمس طالعة = sunny.' },
      { p: 'Water is falling from the sky. It is…', o: ['rainy', 'sunny', 'cloudy', 'hot'], a: 0, e: 'Falling water = rain.', ea: 'مطر = rainy.' },
      { p: 'You need a coat. It is…', o: ['cold', 'hot', 'dry', 'sunny'], a: 0, e: 'Coat weather is cold.', ea: 'الجاكيت للجو البارد.' },
      { p: 'Complete: “___ the weather like today?”', o: ['What’s', 'How’s', 'Where’s', 'Who’s'], a: 0, e: 'What’s the weather like?', ea: 'بنقول What’s the weather like.' },
      { p: 'In summer in Egypt, it is usually…', o: ['hot', 'snowy', 'cold', 'freezing'], a: 0, e: 'Egyptian summers are hot.', ea: 'الصيف في مصر حر.' },
    ],
  },
  {
    n: 16, slug: 'days-months', title: 'Days & Months', titleAr: 'الأيام والشهور', emoji: '📅', ageGroup: '7-9', color: 'mint',
    intro: 'Seven days, twelve months — talk about your week.',
    introAr: 'سبع أيام واتناشر شهر — اتكلم عن أسبوعك.',
    objectives: ['Say the days in order', 'Name all months', 'Say what you do on each day'],
    objectivesAr: ['تقول الأيام بالترتيب', 'تسمّي كل الشهور', 'تقول بتعمل إيه كل يوم'],
    sentences: [['Monday is the first school day.', 'الاتنين أول يوم مدرسة.'], ['My birthday is in July.', 'عيد ميلادي في يوليو.'], ['We rest on Friday.', 'بنستريح يوم الجمعة.']],
    grammarTip: ['Days and months take capital letters in English.', 'الأيام والشهور بتبدأ بحرف كابيتال.'],
    quiz: [
      { p: 'Which day comes after Monday?', o: ['Tuesday', 'Sunday', 'Friday', 'Saturday'], a: 0, e: 'Monday → Tuesday.', ea: 'الاتنين ثم التلات.' },
      { p: 'How many days in a week?', o: ['7', '5', '10', '12'], a: 0, e: 'Seven days.', ea: 'سبعة أيام.' },
      { p: 'Which month comes after January?', o: ['February', 'March', 'December', 'July'], a: 0, e: 'January → February.', ea: 'يناير ثم فبراير.' },
      { p: 'Complete: “My birthday is ___ May.”', o: ['in', 'on', 'at', 'to'], a: 0, e: 'Months take “in”.', ea: 'الشهور بنستخدم معها in.' },
      { p: 'Which day is usually a weekend in Egypt?', o: ['Friday', 'Monday', 'Tuesday', 'Wednesday'], a: 0, e: 'The Egyptian weekend includes Friday.', ea: 'الويك إند في مصر فيه الجمعة.' },
    ],
  },
  {
    n: 17, slug: 'time', title: 'Telling Time', titleAr: 'الوقت', emoji: '🕐', ageGroup: '7-9', color: 'sun',
    intro: 'O’clock, half past, quarter to — tell the time in English.',
    introAr: 'O’clock و half past و quarter to — قول الوقت بالإنجليزي.',
    objectives: ['Read a clock', 'Use o’clock, half past, quarter past/to', 'Ask “What time is it?”'],
    objectivesAr: ['تقرأ الساعة', 'تستخدم o’clock و half past و quarter', 'تسأل What time is it؟'],
    sentences: [['It is three o’clock.', 'الساعة تلاتة.'], ['The class starts at half past eight.', 'الحصة بتبدأ في التمانية والنص.'], ['What time do you go to bed?', 'بتنام الساعة كام؟']],
    grammarTip: ['Use “at” with clock times: at 6 o’clock.', 'بنستخدم at مع الساعة.'],
    quiz: [
      { p: 'What time is “half past two”?', o: ['2:30', '2:15', '2:00', '2:45'], a: 0, e: 'Half past = 30 minutes after.', ea: 'half past = ونص.' },
      { p: '“Quarter past six” is…', o: ['6:15', '6:45', '6:30', '6:00'], a: 0, e: 'Quarter = 15 minutes.', ea: 'quarter = ربع.' },
      { p: 'Complete: “The film starts ___ 8 o’clock.”', o: ['at', 'in', 'on', 'to'], a: 0, e: 'Clock times take “at”.', ea: 'الساعة بنستخدم معها at.' },
      { p: '“12:00 in the day” is…', o: ['noon', 'midnight', 'morning', 'evening'], a: 0, e: 'Midday is noon.', ea: 'منتصف النهار = noon.' },
      { p: 'How many minutes in an hour?', o: ['60', '30', '100', '24'], a: 0, e: '60 minutes per hour.', ea: '٦٠ دقيقة في الساعة.' },
    ],
  },
  {
    n: 18, slug: 'daily-activities', title: 'Daily Activities', titleAr: 'أنشطة اليوم', emoji: '🌞', ageGroup: '7-9', color: 'coral',
    intro: 'Describe your day from morning to night.',
    introAr: 'اوصف يومك من الصبح للليل.',
    objectives: ['Use present simple verbs', 'Order your day', 'Use before/after'],
    objectivesAr: ['تستخدم أفعال المضارع البسيط', 'ترتب يومك', 'تستخدم before/after'],
    sentences: [['I wake up at seven.', 'بصحى الساعة سبعة.'], ['I brush my teeth before breakfast.', 'بغسل سناني قبل الفطار.'], ['After school, I do my homework.', 'بعد المدرسة بعمل واجبي.']],
    grammarTip: ['Add -s for he/she: She wakes up at seven.', 'بنضيف s للغائب: She wakes up.'],
    quiz: [
      { p: 'What do you do first in the morning?', o: ['wake up', 'sleep', 'eat dinner', 'watch TV'], a: 0, e: 'You wake up first.', ea: 'أول حاجة بتصحى.' },
      { p: 'Complete: “She ___ her teeth twice a day.”', o: ['brushes', 'brush', 'brushing', 'brushed'], a: 0, e: 'She + verb-s.', ea: 'مع she بنضيف s.' },
      { p: 'You do this after school.', o: ['homework', 'breakfast', 'sleep', 'wake up'], a: 0, e: 'Homework comes after school.', ea: 'الواجب بعد المدرسة.' },
      { p: 'Which activity is at night?', o: ['sleep', 'breakfast', 'school', 'lunch'], a: 0, e: 'Sleeping happens at night.', ea: 'النوم بالليل.' },
      { p: 'Complete: “I ___ to school by bus.”', o: ['go', 'goes', 'going', 'went'], a: 0, e: 'I + base verb.', ea: 'I + فعل مجرد.' },
    ],
  },
  {
    n: 19, slug: 'greetings', title: 'Greetings & Politeness', titleAr: 'التحيات والمجاملات', emoji: '👋', ageGroup: '4-6', color: 'royal',
    intro: 'Hello, please, thank you — the magic words of English.',
    introAr: 'hello و please و thank you — الكلمات السحرية في الإنجليزي.',
    objectives: ['Greet people at different times', 'Use please and thank you', 'Apologise politely'],
    objectivesAr: ['تسلّم في أوقات مختلفة', 'تستخدم please و thank you', 'تعتذر بأدب'],
    sentences: [['Good morning, teacher!', 'صباح الخير يا أستاذ!'], ['Thank you very much.', 'شكرًا جدًا.'], ['Excuse me, can you help me?', 'عن إذنك، ممكن تساعدني؟']],
    grammarTip: ['“Good morning” before 12, “Good afternoon” 12–6, “Good evening” after 6.', 'صباح الخير قبل ١٢، وبعد الظهر من ١٢ لـ ٦، ومسا الخير بعد ٦.'],
    quiz: [
      { p: 'What do you say at 9 a.m.?', o: ['Good morning', 'Good night', 'Good evening', 'Goodbye'], a: 0, e: 'Morning is before noon.', ea: 'الصبح قبل الظهر.' },
      { p: 'Say thank you when someone…', o: ['helps you', 'hits you', 'leaves', 'sleeps'], a: 0, e: 'Thank people who help you.', ea: 'بنشكر اللي بيساعدنا.' },
      { p: 'Complete: “___ me, where is the toilet?”', o: ['Excuse', 'Sorry', 'Thanks', 'Please'], a: 0, e: 'Excuse me starts a polite request.', ea: 'Excuse me لبداية طلب مؤدب.' },
      { p: 'What do you say when you arrive?', o: ['Hello', 'Goodbye', 'Good night', 'See you'], a: 0, e: 'Hello on arrival.', ea: 'hello وقت الوصول.' },
      { p: 'What do you say when you leave?', o: ['Goodbye', 'Hello', 'Good morning', 'Please'], a: 0, e: 'Goodbye when leaving.', ea: 'goodbye وقت المغادرة.' },
    ],
  },
  {
    n: 20, slug: 'basic-conversations', title: 'Basic Conversations', titleAr: 'محادثات بسيطة', emoji: '💬', ageGroup: '7-9', color: 'mint',
    intro: 'Ask and answer simple questions about yourself.',
    introAr: 'اسأل وجاوب أسئلة بسيطة عن نفسك.',
    objectives: ['Ask “How are you?”', 'Say your name and age', 'Ask someone’s name'],
    objectivesAr: ['تسأل How are you؟', 'تقول اسمك وسنك', 'تسأل حد اسمه إيه'],
    sentences: [['How are you? — I’m fine, thank you!', 'إزيك؟ — أنا كويس، شكرًا!'], ['What is your name? — My name is Youssef.', 'اسمك إيه؟ — اسمي يوسف.'], ['How old are you? — I am eight.', 'عندك كام سنة؟ — عندي تمانية.']],
    grammarTip: ['Verb “be”: I am, you are, he/she is.', 'فعل be: I am, you are, he/she is.'],
    quiz: [
      { p: 'Answer: “How are you?”', o: ['I’m fine, thank you.', 'My name is Ali.', 'I am eight.', 'Yes, I do.'], a: 0, e: 'Respond to a greeting with a feeling.', ea: 'الرد على التحية بحالك.' },
      { p: 'Ask someone’s name.', o: ['What is your name?', 'How are you?', 'How old are you?', 'Where are you?'], a: 0, e: 'What is your name?', ea: 'What is your name؟' },
      { p: 'Complete: “I ___ eight years old.”', o: ['am', 'is', 'are', 'be'], a: 0, e: 'I am.', ea: 'I am.' },
      { p: 'Complete: “She ___ my teacher.”', o: ['is', 'am', 'are', 'be'], a: 0, e: 'She is.', ea: 'She is.' },
      { p: 'Reply politely: “Nice to meet you!”', o: ['Nice to meet you too!', 'I am eight.', 'Goodbye.', 'No.'], a: 0, e: 'Reciprocate the greeting.', ea: 'بنرد بالمثل.' },
    ],
  },
  {
    n: 21, slug: 'basic-grammar', title: 'Basic Grammar', titleAr: 'قواعد أساسية', emoji: '📐', ageGroup: '10-12', color: 'grape',
    intro: 'am/is/are, a/an, plurals, this/that and simple questions.',
    introAr: 'am/is/are و a/an والجمع و this/that والأسئلة البسيطة.',
    objectives: ['Use am/is/are correctly', 'Form plurals', 'Use this, that, these, those'],
    objectivesAr: ['تستخدم am/is/are صح', 'تكوّن الجمع', 'تستخدم this, that, these, those'],
    sentences: [['I am a student.', 'أنا طالب.'], ['These are my books.', 'دي كتبي.'], ['That is not my pen.', 'ده مش قلمي.']],
    grammarTip: ['this/these = near, that/those = far.', 'this/these قريب، that/those بعيد.'],
    quiz: [
      { p: 'Complete: “They ___ my friends.”', o: ['are', 'is', 'am', 'be'], a: 0, e: 'They are.', ea: 'They are.' },
      { p: 'Choose the plural of “box”.', o: ['boxes', 'boxs', 'boxies', 'boxses'], a: 0, e: 'Add -es after x.', ea: 'بنضيف es بعد x.' },
      { p: 'Complete: “___ is my sister.” (near)', o: ['This', 'These', 'Those', 'That'], a: 0, e: 'This = singular near.', ea: 'this للمفرد القريب.' },
      { p: 'Complete: “I am ___ engineer.”', o: ['an', 'a', 'the', '—'], a: 0, e: 'Vowel sound → an.', ea: 'قبل صوت متحرك بنستخدم an.' },
      { p: 'Which question is correct?', o: ['Is she your teacher?', 'She is your teacher?', 'Does she is your teacher?', 'Is she your teacher.'], a: 0, e: 'Invert be and subject for a question.', ea: 'نقلب be والفاعل للسؤال.' },
    ],
  },
  {
    n: 22, slug: 'reading', title: 'Reading Time', titleAr: 'وقت القراءة', emoji: '📖', ageGroup: '10-12', color: 'sky',
    intro: 'Read short stories and answer simple comprehension questions.',
    introAr: 'اقرأ قصص قصيرة وجاوب أسئلة فهم بسيطة.',
    objectives: ['Read a short story', 'Find the main idea', 'Answer who/what/where questions'],
    objectivesAr: ['تقرأ قصة قصيرة', 'تلاقي الفكرة الرئيسية', 'تجيب أسئلة من/إيه/فين'],
    sentences: [['Maya has a small cat.', 'مايا عندها قطة صغيرة.'], ['The cat sleeps all day.', 'القطة بتنام طول النهار.'], ['Maya loves her cat very much.', 'مايا بتحب قطتها جدًا.']],
    grammarTip: ['Read for the main idea first, then for details.', 'اقرأ للفكرة الرئيسية أول وبعدين للتفاصيل.'],
    quiz: [
      { p: 'Who has a cat?', o: ['Maya', 'Omar', 'Sara', 'Ali'], a: 0, e: 'The story says “Maya has a small cat”.', ea: 'القصة بتقول مايا عندها قطة.' },
      { p: 'What does the cat do all day?', o: ['sleeps', 'runs', 'sings', 'swims'], a: 0, e: '“The cat sleeps all day”.', ea: 'القطة بتنام طول النهار.' },
      { p: 'How does Maya feel about the cat?', o: ['she loves it', 'she is afraid', 'she is angry', 'she is bored'], a: 0, e: 'She loves her cat very much.', ea: 'هي بتحب قطتها جدًا.' },
      { p: 'Is the cat big?', o: ['No, it is small.', 'Yes, it is huge.', 'Yes, it is medium.', 'The story doesn’t say.'], a: 0, e: 'The cat is small.', ea: 'القطة صغيرة.' },
      { p: 'What is the best title?', o: ['Maya and Her Cat', 'A Big Dog', 'The School Day', 'My Lunch'], a: 0, e: 'The story is about Maya and her cat.', ea: 'القصة عن مايا وقطتها.' },
    ],
  },
  {
    n: 23, slug: 'writing', title: 'Writing Starter', titleAr: 'أساسيات الكتابة', emoji: '✍️', ageGroup: '10-12', color: 'coral',
    intro: 'Write about yourself in five complete sentences.',
    introAr: 'اكتب عن نفسك في خمس جمل كاملة.',
    objectives: ['Write a capital letter', 'End sentences with a full stop', 'Write about yourself'],
    objectivesAr: ['تكتب حرف كابيتال', 'تنهي الجملة بنقطة', 'تكتب عن نفسك'],
    sentences: [['My name is Malak.', 'اسمي ملاك.'], ['I am eleven years old.', 'عندي حداشر سنة.'], ['I like drawing and reading.', 'بحب الرسم والقراءة.']],
    grammarTip: ['Every sentence starts with a capital letter and ends with a full stop.', 'كل جملة بتبدأ بكابيتال وتنتهي بنقطة.'],
    quiz: [
      { p: 'Which sentence is correct?', o: ['I live in Alexandria.', 'i live in alexandria.', 'I live in alexandria', 'i Live In Alexandria.'], a: 0, e: 'Capital I and capital city name, full stop at the end.', ea: 'I كابيتال واسم المدينة كابيتال ونقطة في الآخر.' },
      { p: 'What does a sentence start with?', o: ['a capital letter', 'a comma', 'a full stop', 'a number'], a: 0, e: 'Start with a capital letter.', ea: 'الجملة بتبدأ بحرف كابيتال.' },
      { p: 'What does a sentence end with?', o: ['a full stop', 'a capital letter', 'an apostrophe', 'a dash'], a: 0, e: 'Statements end with a full stop.', ea: 'الجملة الخبرية بتنتهي بنقطة.' },
      { p: 'Complete: “My favourite colour ___ green.”', o: ['is', 'are', 'am', 'be'], a: 0, e: 'Singular subject → is.', ea: 'فاعل مفرد → is.' },
      { p: 'Which is a complete sentence?', o: ['I have two brothers.', 'Two brothers.', 'Have two.', 'Brothers two I.'], a: 0, e: 'A complete sentence needs a subject and a verb.', ea: 'الجملة الكاملة محتاجة فاعل وفعل.' },
    ],
  },
  {
    n: 24, slug: 'listening', title: 'Listening Skills', titleAr: 'مهارات الاستماع', emoji: '🎧', ageGroup: '10-12', color: 'mint',
    intro: 'Train your ears with short listening tasks.',
    introAr: 'درب ودنك بمهام استماع قصيرة.',
    objectives: ['Understand short audio', 'Spot key words', 'Follow instructions'],
    objectivesAr: ['تفهم صوت قصير', 'تلتقط كلمات مفتاحية', 'تنفذ تعليمات'],
    sentences: [['Listen and repeat.', 'اسمع وكرر.'], ['The red ball is under the chair.', 'الكورة الحمرا تحت الكرسي.'], ['Open your book at page ten.', 'افتح كتابك صفحة عشرة.']],
    grammarTip: ['Listen for numbers, colours and positions.', 'ركز على الأرقام والألوان والأماكن.'],
    quiz: [
      { p: 'The teacher says “open page ten”. Open page…', o: ['10', '8', '12', '2'], a: 0, e: 'Ten = 10.', ea: 'ten = ١٠.' },
      { p: 'You hear “the ball is under the chair”. The ball is…', o: ['under the chair', 'on the chair', 'next to the chair', 'in the box'], a: 0, e: 'Under = below.', ea: 'under = تحت.' },
      { p: 'You hear “it is raining”. You need…', o: ['an umbrella', 'sunglasses', 'a hat', 'a fan'], a: 0, e: 'Rain → umbrella.', ea: 'مطر → شمسية.' },
      { p: 'You hear “my number is five”. Which number?', o: ['5', '4', '9', '6'], a: 0, e: 'Five = 5.', ea: 'five = ٥.' },
      { p: 'Listen-and-repeat practice improves…', o: ['pronunciation', 'handwriting', 'typing', 'drawing'], a: 0, e: 'Repetition trains your pronunciation.', ea: 'التكرار بيحسّن النطق.' },
    ],
  },
  {
    n: 25, slug: 'speaking', title: 'Speaking Star', titleAr: 'نجم المحادثة', emoji: '🎤', ageGroup: '10-12', color: 'sun',
    intro: 'Speak English out loud with simple role-plays.',
    introAr: 'اتكلم إنجليزي بصوت عالي بتمثيل أدوار بسيط.',
    objectives: ['Introduce yourself aloud', 'Ask three questions', 'Talk about your day'],
    objectivesAr: ['تعرف بنفسك بصوت عالي', 'تسأل تلات أسئلة', 'تتكلم عن يومك'],
    sentences: [['Hello! My name is Malak. I am eleven.', 'أهلًا! اسمي ملاك. عندي حداشر سنة.'], ['I like English and music.', 'بحب الإنجليزي والموسيقى.'], ['What do you like to do?', 'بتحب تعمل إيه؟']],
    grammarTip: ['Speak slowly and clearly. Pause between sentences.', 'اتكلم ببطء ووضوح واعمل وقفات بين الجمل.'],
    quiz: [
      { p: 'How do you start a self-introduction?', o: ['Hello! My name is…', 'Goodbye!', 'I don’t know.', 'What?'], a: 0, e: 'Start with a greeting and your name.', ea: 'ابدأ بتحية واسمك.' },
      { p: 'Ask about hobbies.', o: ['What do you like to do?', 'How old are you?', 'Where do you live?', 'What time is it?'], a: 0, e: 'Hobbies question.', ea: 'سؤال عن الهوايات.' },
      { p: 'Complete: “I ___ English and music.”', o: ['like', 'likes', 'liking', 'liked'], a: 0, e: 'I + base verb.', ea: 'I + فعل مجرد.' },
      { p: 'Which sentence is about your day?', o: ['I wake up at seven and go to school.', 'My name is Ali.', 'I am from Egypt.', 'I have a dog.'], a: 0, e: 'A daily routine sentence.', ea: 'جملة عن الروتين اليومي.' },
      { p: 'Good speaking practice means…', o: ['speaking out loud every day', 'only reading silently', 'never listening', 'avoiding mistakes'], a: 0, e: 'Consistent loud practice builds fluency.', ea: 'التدريب الصوتي المنتظم بيبني الطلاقة.' },
    ],
  },
];

function buildQuiz(slug: string, rows: UnitSpec['quiz']): Question[] {
  return rows.map((r, i) => ({
    id: `kids-${slug}-q${i + 1}`,
    type: 'multiple-choice' as const,
    prompt: r.p,
    options: r.o,
    answers: [r.o[r.a]],
    explanation: r.e,
    explanationAr: r.ea,
    points: 1,
  }));
}

export const kidsUnits: KidsUnit[] = specs.map((s) => {
  const words = (kidsWordsByCategory[s.slug] ?? []).slice(0, 10);
  return {
    id: `kidunit-${s.slug}`,
    slug: s.slug,
    number: s.n,
    title: s.title,
    titleAr: s.titleAr,
    emoji: s.emoji,
    ageGroup: s.ageGroup,
    color: s.color,
    intro: s.intro,
    introAr: s.introAr,
    objectives: s.objectives,
    objectivesAr: s.objectivesAr,
    words: words.length ? words : kidsWords.slice(0, 6),
    sentences: s.sentences.map(([en, ar]) => ({ en, ar })),
    grammarTip: s.grammarTip ? { en: s.grammarTip[0], ar: s.grammarTip[1] } : undefined,
    lessons: [
      {
        id: `kids-${s.slug}-l1`, slug: `${s.slug}-discover`, title: 'Discover the words', titleAr: 'اكتشف الكلمات', kind: 'vocabulary', minutes: 6, xp: 10,
        content: {
          objectives: [`Learn ${(words.length ? words : kidsWords.slice(0, 6)).length} new picture words`, 'Say each word out loud with Coco'],
          objectivesAr: [`اتعلم ${(words.length ? words : kidsWords.slice(0, 6)).length} كلمة جديدة بالصور`, 'قول كل كلمة بصوت عالي مع كوكو'],
          blocks: [
            { type: 'text', en: s.intro, ar: s.introAr },
            { type: 'tip', en: 'Tap the speaker next to a word to hear it, then repeat it three times.', ar: 'اضغط على السماعة جانب الكلمة تسمعها، وبعدين كررها ٣ مرات.' },
          ],
          wordlist: words.length ? words : kidsWords.slice(0, 6),
        },
      },
      {
        id: `kids-${s.slug}-l2`, slug: `${s.slug}-listen`, title: 'Listen & repeat', titleAr: 'اسمع وكرر', kind: 'listening', minutes: 5, xp: 10,
        content: {
          objectives: ['Listen to the sentences', 'Repeat each sentence clearly'],
          objectivesAr: ['اسمع الجمل', 'كرر كل جملة بوضوح'],
          blocks: s.sentences.map(([en, ar]) => ({ type: 'example' as const, en, ar })),
          audioText: s.sentences.map(([en]) => en).join('. '),
          prompt: { en: 'Repeat each sentence after the audio.', ar: 'كرر كل جملة بعد الصوت.' },
        },
      },
      {
        id: `kids-${s.slug}-l3`, slug: `${s.slug}-sentences`, title: 'Make sentences', titleAr: 'كوّن جمل', kind: 'speaking', minutes: 6, xp: 15,
        content: {
          objectives: ['Use the new words in a full sentence', 'Speak without reading everything'],
          objectivesAr: ['استخدم الكلمات الجديدة في جملة كاملة', 'اتكلم من غير ما تقرا كل حاجة'],
          blocks: s.grammarTip ? [{ type: 'tip' as const, en: s.grammarTip[0], ar: s.grammarTip[1] }] : [],
          prompt: { en: `Say one sentence using “${(words[0]?.en ?? 'hello')}” out loud.`, ar: `قول جملة واحدة فيها «${(words[0]?.ar ?? 'أهلًا')}» بصوت عالي.` },
        },
      },
      {
        id: `kids-${s.slug}-l4`, slug: `${s.slug}-write`, title: 'Trace & write', titleAr: 'اكتب وتعلّم', kind: 'writing', minutes: 5, xp: 10,
        content: {
          objectives: ['Copy the words carefully', 'Notice capital and small letters'],
          objectivesAr: ['اكتب الكلمات بعناية', 'لاحظ الحرف الكبير والصغير'],
          blocks: [{ type: 'text' as const, en: 'Copy each word on paper or in the box below. Say the letters as you write them.', ar: 'اكتب كل كلمة على ورق أو في الصندوق تحت. قول الحروف وإنت بتكتب.' }],
          checklist: ['I copied every word', 'My letters are the right size', 'I said each letter out loud'],
          prompt: { en: 'Write three of the new words in your own hand.', ar: 'اكتب تلات كلمات من الكلمات الجديدة بإيدك.' },
          exampleAnswer: (words.slice(0, 3).map((w) => w.en).join(', ')) || 'cat, dog, bird',
        },
      },
      {
        id: `kids-${s.slug}-l5`, slug: `${s.slug}-quiz`, title: 'Quiz time', titleAr: 'وقت الكويز', kind: 'assessment', minutes: 5, xp: 20,
        exercises: buildQuiz(s.slug, s.quiz),
      },
    ],
    quiz: buildQuiz(s.slug, s.quiz),
  };
});

export const kidsUnitBySlug = Object.fromEntries(kidsUnits.map((u) => [u.slug, u]));

/** Kids unit quiz variants for games that shuffle options deterministically. */
export function kidsQuizFor(slug: string) {
  const u = kidsUnitBySlug[slug];
  return u ? shuffle(u.quiz, 3).slice(0, 5) : [];
}
