import type { VocabWord, CEFR } from '@/lib/types';

/**
 * Picture vocabulary used across COURSENO Kids units and games.
 * Compact tuples keep the curriculum editable and human-readable.
 */
type K = [en: string, ar: string, emoji: string, unit: string, example: string, exampleAr: string];

const rows: K[] = [
  // alphabet & phonics (unit 1-2) — anchor words
  ['apple', 'تفاحة', '🍎', 'alphabet', 'A is for apple.', 'حرف A لحرف apple.'],
  ['ball', 'كرة', '⚽', 'alphabet', 'B is for ball.', 'حرف B لكلمة ball.'],
  ['cat', 'قطة', '🐱', 'alphabet', 'C is for cat.', 'حرف C لكلمة cat.'],
  ['dog', 'كلب', '🐶', 'alphabet', 'D is for dog.', 'حرف D لكلمة dog.'],
  ['egg', 'بيضة', '🥚', 'alphabet', 'E is for egg.', 'حرف E لكلمة egg.'],
  ['fish', 'سمكة', '🐟', 'alphabet', 'F is for fish.', 'حرف F لكلمة fish.'],
  ['goat', 'عنزة', '🐐', 'alphabet', 'G is for goat.', 'حرف G لكلمة goat.'],
  ['hat', 'قبعة', '👒', 'alphabet', 'H is for hat.', 'حرف H لكلمة hat.'],
  ['ice cream', 'آيس كريم', '🍦', 'alphabet', 'I is for ice cream.', 'حرف I لكلمة ice cream.'],
  ['jug', 'إبريق', '🏺', 'alphabet', 'J is for jug.', 'حرف J لكلمة jug.'],
  ['kite', 'طيّارة ورقية', '🪁', 'alphabet', 'K is for kite.', 'حرف K لكلمة kite.'],
  ['lion', 'أسد', '🦁', 'alphabet', 'L is for lion.', 'حرف L لكلمة lion.'],
  ['moon', 'قمر', '🌙', 'alphabet', 'M is for moon.', 'حرف M لكلمة moon.'],
  ['nose', 'أنف', '👃', 'alphabet', 'N is for nose.', 'حرف N لكلمة nose.'],
  ['orange', 'برتقالة', '🍊', 'alphabet', 'O is for orange.', 'حرف O لكلمة orange.'],
  ['pen', 'قلم', '🖊️', 'alphabet', 'P is for pen.', 'حرف P لكلمة pen.'],
  ['queen', 'ملكة', '👑', 'alphabet', 'Q is for queen.', 'حرف Q لكلمة queen.'],
  ['rabbit', 'أرنب', '🐰', 'alphabet', 'R is for rabbit.', 'حرف R لكلمة rabbit.'],
  ['sun', 'شمس', '☀️', 'alphabet', 'S is for sun.', 'حرف S لكلمة sun.'],
  ['tree', 'شجرة', '🌳', 'alphabet', 'T is for tree.', 'حرف T لكلمة tree.'],
  ['umbrella', 'شمسية', '☂️', 'alphabet', 'U is for umbrella.', 'حرف U لكلمة umbrella.'],
  ['van', 'عربية نقل', '🚐', 'alphabet', 'V is for van.', 'حرف V لكلمة van.'],
  ['water', 'ماء', '💧', 'alphabet', 'W is for water.', 'حرف W لكلمة water.'],
  ['box', 'صندوق', '📦', 'alphabet', 'X is in box.', 'حرف X في كلمة box.'],
  ['yak', 'ياك', '🐃', 'alphabet', 'Y is for yak.', 'حرف Y لكلمة yak.'],
  ['zebra', 'حمار وحشي', '🦓', 'alphabet', 'Z is for zebra.', 'حرف Z لكلمة zebra.'],
  ['ship', 'سفينة', '🚢', 'phonics', 'It is a big ship.', 'دي سفينة كبيرة.'],
  ['chair', 'كرسي', '🪑', 'phonics', 'This chair is small.', 'الكرسي ده صغير.'],
  ['thumb', 'إبهام', '👍', 'phonics', 'Show me your thumb.', 'وريني صباعك.'],

  // numbers 3
  ['one', 'واحد', '1️⃣', 'numbers', 'I have one nose.', 'عندي أنف واحد.'],
  ['two', 'اتنين', '2️⃣', 'numbers', 'I have two eyes.', 'عندي عينين.'],
  ['three', 'تلاتة', '3️⃣', 'numbers', 'There are three stars.', 'فيه تلات نجوم.'],
  ['four', 'أربعة', '4️⃣', 'numbers', 'A cat has four legs.', 'القطة عندها أربع أرجل.'],
  ['five', 'خمسة', '5️⃣', 'numbers', 'One hand has five fingers.', 'الإيد فيها خمس صوابع.'],
  ['ten', 'عشرة', '🔟', 'numbers', 'Count to ten.', 'اعدّ لحد عشرة.'],
  ['twenty', 'عشرين', '🔤', 'numbers', 'Twenty is two tens.', 'العشرين هي عشرتين.'],

  // colors 4
  ['red', 'أحمر', '🔴', 'colors', 'The apple is red.', 'التفاحة حمرا.'],
  ['blue', 'أزرق', '🔵', 'colors', 'The sky is blue.', 'السماء زرقا.'],
  ['green', 'أخضر', '🟢', 'colors', 'The leaf is green.', 'الورقة خضرا.'],
  ['yellow', 'أصفر', '🟡', 'colors', 'The sun is yellow.', 'الشمس صفرا.'],
  ['orange colour', 'برتقالي', '🟠', 'colors', 'Carrots are orange.', 'الجزر برتقالي.'],
  ['purple', 'بنفسجي', '🟣', 'colors', 'My bag is purple.', 'شنطتي بنفسجي.'],
  ['black', 'أسود', '⚫', 'colors', 'The cat is black.', 'القطة سودا.'],
  ['white', 'أبيض', '⚪', 'colors', 'Milk is white.', 'اللبن أبيض.'],

  // shapes 5
  ['circle', 'دايرة', '⭕', 'shapes', 'Draw a circle.', 'ارسم دايرة.'],
  ['square', 'مربع', '🟦', 'shapes', 'A box is a square.', 'الصندوق مربع.'],
  ['triangle', 'مثلث', '🔺', 'shapes', 'The roof is a triangle.', 'السقف مثلث.'],
  ['star', 'نجمة', '⭐', 'shapes', 'A star has five points.', 'النجمة ليها خمس رؤوس.'],
  ['heart', 'قلب', '❤️', 'shapes', 'I love you with all my heart.', 'بحبك من قلبي.'],
  ['rectangle', 'مستطيل', '▭', 'shapes', 'The door is a rectangle.', 'الباب مستطيل.'],

  // animals 6
  ['elephant', 'فيل', '🐘', 'animals', 'The elephant is big.', 'الفيل كبير.'],
  ['monkey', 'قرد', '🐒', 'animals', 'The monkey likes bananas.', 'القرد بيحب الموز.'],
  ['horse', 'حصان', '🐴', 'animals', 'The horse can run fast.', 'الحصان بيجري بسرعة.'],
  ['bird', 'طير', '🐦', 'animals', 'The bird can fly.', 'الطير بيطير.'],
  ['cow', 'بقرة', '🐄', 'animals', 'The cow gives milk.', 'البقرة بتدي لبن.'],
  ['sheep', 'خروف', '🐑', 'animals', 'The sheep is white.', 'الخروف أبيض.'],
  ['duck', 'بطة', '🦆', 'animals', 'The duck swims.', 'البطة بتعوم.'],
  ['tiger', 'نمر', '🐯', 'animals', 'The tiger has stripes.', 'النمر عنده خطوط.'],

  // fruits 7
  ['banana', 'موزة', '🍌', 'fruits', 'I eat a banana every day.', 'بأكل موزة كل يوم.'],
  ['grapes', 'عنب', '🍇', 'fruits', 'Grapes are sweet.', 'العنب حلو.'],
  ['strawberry', 'فراولة', '🍓', 'fruits', 'I like strawberries.', 'بحب الفراولة.'],
  ['watermelon', 'بطيخ', '🍉', 'fruits', 'Watermelon is cool in summer.', 'البطيخ منعش في الصيف.'],
  ['mango', 'مانجة', '🥭', 'fruits', 'Mangoes grow in Egypt.', 'المانجة بتنمو في مصر.'],
  ['lemon', 'ليمون', '🍋', 'fruits', 'A lemon is sour.', 'الليمون حامض.'],
  ['apple fruit', 'تفاحة', '🍏', 'fruits', 'An apple a day is healthy.', 'تفاحة كل يوم صحية.'],

  // vegetables 8
  ['carrot', 'جزر', '🥕', 'vegetables', 'Rabbits love carrots.', 'الأرانب بتحب الجزر.'],
  ['tomato', 'طماطم', '🍅', 'vegetables', 'Tomato is red.', 'الطماطم حمرا.'],
  ['potato', 'بطاطس', '🥔', 'vegetables', 'We eat potatoes with chicken.', 'بنأكل بطاطس مع فراخ.'],
  ['onion', 'بصل', '🧅', 'vegetables', 'Onions can make you cry.', 'البصل ممكن يخليك تعيط.'],
  ['corn', 'ذرة', '🌽', 'vegetables', 'Corn is yellow.', 'الذرة صفرا.'],
  ['broccoli', 'بروكلي', '🥦', 'vegetables', 'Broccoli is green.', 'البروكلي أخضر.'],

  // family 9
  ['mother', 'أم', '👩', 'family', 'My mother cooks well.', 'أمي بتطبخ حلو.'],
  ['father', 'أب', '👨', 'family', 'My father works hard.', 'أبويا بيشتغل بجد.'],
  ['sister', 'أخت', '👧', 'family', 'My sister is kind.', 'أختي طيبة.'],
  ['brother', 'أخ', '👦', 'family', 'My brother plays football.', 'أخويا بيلعب كورة.'],
  ['grandmother', 'جدة', '👵', 'family', 'My grandmother tells stories.', 'جدتي بتحكي قصص.'],
  ['grandfather', 'جد', '👴', 'family', 'My grandfather walks every morning.', 'جدي بيمشي كل صباح.'],
  ['baby', 'طفل صغير', '👶', 'family', 'The baby is sleeping.', 'الطفل نايم.'],

  // body 10
  ['head', 'راس', '🧠', 'body', 'Touch your head.', 'المس راسك.'],
  ['eye', 'عين', '👁️', 'body', 'I have two eyes.', 'عندي عينين.'],
  ['hand', 'إيد', '✋', 'body', 'Wash your hands.', 'اغسل إيديك.'],
  ['foot', 'قدم', '🦶', 'body', 'My foot hurts.', 'قدمي بتوجعني.'],
  ['ear', 'ودن', '👂', 'body', 'I hear with my ears.', 'بسمع بوداني.'],
  ['nose body', 'أنف', '👃', 'body', 'I smell with my nose.', 'بشم بأنفي.'],
  ['mouth', 'بق', '👄', 'body', 'Open your mouth.', 'افتح بقك.'],
  ['tooth', 'سنة', '🦷', 'body', 'Brush your teeth.', 'اغسل سنانك.'],

  // food & drinks 11
  ['bread', 'عيش', '🍞', 'food', 'We eat bread every day.', 'بنأكل عيش كل يوم.'],
  ['milk', 'لبن', '🥛', 'food', 'I drink milk at breakfast.', 'بشرب لبن في الفطار.'],
  ['juice', 'عصير', '🧃', 'food', 'Orange juice is tasty.', 'عصير البرتقال لذيذ.'],
  ['rice', 'رز', '🍚', 'food', 'We eat rice and fish.', 'بنأكل رز وسمك.'],
  ['chicken', 'فراخ', '🍗', 'food', 'Chicken is my favourite.', 'الفراخ أحب حاجة عندي.'],
  ['cake', 'تورتة', '🍰', 'food', 'We eat cake at birthdays.', 'بنأكل تورتة في أعياد الميلاد.'],
  ['water drink', 'ماء', '🥤', 'food', 'Drink water every day.', 'اشرب مية كل يوم.'],
  ['tea', 'شاي', '🍵', 'food', 'My mother drinks tea.', 'أمي بتشرب شاي.'],

  // clothes 12
  ['shirt', 'قميص', '👕', 'clothes', 'My shirt is blue.', 'قميصي أزرق.'],
  ['trousers', 'بنطلون', '👖', 'clothes', 'These trousers are new.', 'البنطلون ده جديد.'],
  ['shoes', 'جزمة', '👟', 'clothes', 'Put on your shoes.', 'البس جزمتك.'],
  ['dress', 'فستان', '👗', 'clothes', 'Her dress is pretty.', 'فستانها جميل.'],
  ['hat clothes', 'قبعة', '🧢', 'clothes', 'Wear a hat in the sun.', 'البس قبعة في الشمس.'],
  ['jacket', 'جاكيت', '🧥', 'clothes', 'It is cold — wear a jacket.', 'الجو بارد — البس جاكيت.'],
  ['socks', 'شراب', '🧦', 'clothes', 'I lost my socks.', 'ضيعت شرابي.'],

  // school 13
  ['book', 'كتاب', '📚', 'school', 'This book is fun.', 'الكتاب ده ممتع.'],
  ['pencil', 'قلم رصاص', '✏️', 'school', 'I write with a pencil.', 'بكتب بقلم رصاص.'],
  ['bag', 'شنطة', '🎒', 'school', 'My bag is heavy.', 'شنطتي تقيلة.'],
  ['ruler', 'مسطرة', '📏', 'school', 'Use a ruler to draw lines.', 'استخدم مسطرة ترسم خطوط.'],
  ['scissors', 'مقص', '✂️', 'school', 'Be careful with scissors.', 'خد بالك من المقص.'],
  ['teacher', 'مدرّس', '👩‍🏫', 'school', 'My teacher is kind.', 'مدرستي لطيفة.'],
  ['classroom', 'فصل', '🏫', 'school', 'Our classroom is big.', 'فصلنا كبير.'],

  // toys 14
  ['ball toy', 'كرة', '🪀', 'toys', 'Let’s play with the ball.', 'يلا نلعب بالكرة.'],
  ['doll', 'عروسة', '🪆', 'toys', 'She has a new doll.', 'عندها عروسة جديدة.'],
  ['car', 'عربية', '🚗', 'toys', 'My toy car is red.', 'عربية لعبتي حمرا.'],
  ['train', 'قطر', '🚂', 'toys', 'The train goes fast.', 'القطر بيمشي بسرعة.'],
  ['teddy', 'دبدوب', '🧸', 'toys', 'I sleep with my teddy.', 'بأنام مع دبدوبي.'],
  ['puzzle', 'بازل', '🧩', 'toys', 'This puzzle has 20 pieces.', 'البازل ده ٢٠ قطعة.'],

  // weather 15
  ['sunny', 'مشمس', '🌞', 'weather', 'It is sunny today.', 'الجو مشمس النهاردة.'],
  ['rainy', 'ممطر', '🌧️', 'weather', 'It is rainy outside.', 'الجو ممطر برة.'],
  ['cloudy', 'غائم', '☁️', 'weather', 'The sky is cloudy.', 'السماء غائمة.'],
  ['windy', 'فيه هوا', '💨', 'weather', 'It is windy at the beach.', 'فيه هوا على الشاطئ.'],
  ['snowy', 'مثلج', '❄️', 'weather', 'It is snowy in winter.', 'الجو مثلج في الشتا.'],
  ['hot', 'حار', '🥵', 'weather', 'It is hot in summer.', 'الجو حار في الصيف.'],
  ['cold', 'بارد', '🥶', 'weather', 'It is cold today.', 'الجو بارد النهاردة.'],

  // days & months 16
  ['Monday', 'الاتنين', '1️⃣', 'time', 'We go to school on Monday.', 'بنروح المدرسة يوم الاتنين.'],
  ['Tuesday', 'التلات', '2️⃣', 'time', 'Tuesday comes after Monday.', 'التلات بعد الاتنين.'],
  ['Friday', 'الجمعة', '🎉', 'time', 'Friday is my favourite day.', 'الجمعة أحب يوم عندي.'],
  ['Sunday', 'الحد', '7️⃣', 'time', 'We visit family on Sunday.', 'بنزور العيلة يوم الحد.'],
  ['January', 'يناير', '🌨️', 'time', 'January is the first month.', 'يناير أول شهر.'],
  ['July', 'يوليو', '☀️', 'time', 'July is very hot.', 'يوليو حر جدًا.'],
  ['December', 'ديسمبر', '🎄', 'time', 'December is the last month.', 'ديسمبر آخر شهر.'],

  // time 17
  ['morning', 'الصبح', '🌅', 'time', 'Good morning!', 'صباح الخير!'],
  ['evening', 'المسا', '🌆', 'time', 'Good evening!', 'مسا الخير!'],
  ['night', 'الليل', '🌃', 'time', 'Good night!', 'تصبح على خير!'],
  ['clock', 'ساعة', '🕐', 'time', 'Look at the clock.', 'بص على الساعة.'],
  ['hour', 'ساعة (مدة)', '⏳', 'time', 'A lesson is one hour.', 'الدرس ساعة.'],

  // daily activities 18
  ['wake up', 'يصحى', '⏰', 'activities', 'I wake up at seven.', 'بصحى الساعة سبعة.'],
  ['brush teeth', 'يغسل سنانه', '🪥', 'activities', 'I brush my teeth twice a day.', 'بغسل سناني مرتين في اليوم.'],
  ['eat breakfast', 'يفطر', '🍳', 'activities', 'We eat breakfast together.', 'بنفطر مع بعض.'],
  ['go to school', 'يروح المدرسة', '🎒', 'activities', 'I go to school by bus.', 'بروح المدرسة بالأتوبيس.'],
  ['play', 'يلعب', '🤸', 'activities', 'Children play in the park.', 'الأطفال بيلعبوا في الجنينة.'],
  ['sleep', 'ينام', '😴', 'activities', 'I sleep at nine.', 'بنام الساعة تسعة.'],
  ['read', 'يقرأ', '📖', 'activities', 'I read a story every night.', 'بقرأ قصة كل ليلة.'],

  // greetings 19
  ['hello', 'أهلًا', '👋', 'greetings', 'Hello! How are you?', 'أهلًا! إزيك؟'],
  ['goodbye', 'مع السلامة', '🙋', 'greetings', 'Goodbye! See you tomorrow.', 'مع السلامة! أشوفك بكرة.'],
  ['please', 'لو سمحت', '🙏', 'greetings', 'Milk, please.', 'لبن، لو سمحت.'],
  ['thank you', 'شكرًا', '🧡', 'greetings', 'Thank you very much!', 'شكرًا جدًا!'],
  ['sorry', 'آسف', '😔', 'greetings', 'I am sorry for being late.', 'آسف على التأخير.'],
  ['excuse me', 'عن إذنك', '✋', 'greetings', 'Excuse me, where is the gate?', 'عن إذنك، فين البوابة؟'],
];

export const kidsWords: VocabWord[] = rows.map(([en, ar, emoji, unit, example, exampleAr]) => ({
  id: `kid-${en.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
  en,
  ar,
  emoji,
  pos: 'noun',
  level: 'pre-a1',
  category: unit,
  example,
  exampleAr,
}));

export const kidsWordsByCategory = kidsWords.reduce<Record<string, VocabWord[]>>((acc, w) => {
  (acc[w.category] ??= []).push(w);
  return acc;
}, {});

export const vocabCategories: { slug: string; en: string; ar: string; emoji: string; kids?: boolean }[] = [
  { slug: 'daily-life', en: 'Daily Life', ar: 'الحياة اليومية', emoji: '🏠' },
  { slug: 'family', en: 'Family', ar: 'العيلة', emoji: '👨‍👩‍👧' },
  { slug: 'education', en: 'Education', ar: 'التعليم', emoji: '🎓' },
  { slug: 'university', en: 'University', ar: 'الجامعة', emoji: '🏛️' },
  { slug: 'technology', en: 'Technology', ar: 'التكنولوجيا', emoji: '💻' },
  { slug: 'programming', en: 'Programming', ar: 'البرمجة', emoji: '👨‍💻' },
  { slug: 'engineering', en: 'Engineering', ar: 'الهندسة', emoji: '⚙️' },
  { slug: 'business', en: 'Business', ar: 'الأعمال', emoji: '📈' },
  { slug: 'jobs', en: 'Jobs', ar: 'الوظايف', emoji: '💼' },
  { slug: 'interviews', en: 'Interviews', ar: 'المقابلات', emoji: '🤝' },
  { slug: 'travel', en: 'Travel', ar: 'السفر', emoji: '✈️' },
  { slug: 'food', en: 'Food', ar: 'الأكل', emoji: '🍽️' },
  { slug: 'shopping', en: 'Shopping', ar: 'التسوق', emoji: '🛍️' },
  { slug: 'health', en: 'Health', ar: 'الصحة', emoji: '🏥' },
  { slug: 'communication', en: 'Communication', ar: 'التواصل', emoji: '💬' },
  { slug: 'relationships', en: 'Relationships', ar: 'العلاقات', emoji: '🤗' },
  { slug: 'emotions', en: 'Emotions', ar: 'المشاعر', emoji: '😊' },
  { slug: 'nature', en: 'Nature', ar: 'الطبيعة', emoji: '🌿' },
  { slug: 'science', en: 'Science', ar: 'العلوم', emoji: '🔬' },
  { slug: 'finance', en: 'Finance', ar: 'المالية', emoji: '💰' },
  { slug: 'media', en: 'Media', ar: 'الإعلام', emoji: '📰' },
  { slug: 'advanced', en: 'Advanced Vocabulary', ar: 'مفردات متقدمة', emoji: '🧠' },
];
