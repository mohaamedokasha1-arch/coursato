import type { SubjectId, Unit } from './curriculum';

/**
 * Content for the grades beyond Grade 1. Kept in its own module so the core
 * curriculum file stays readable and this one can grow grade by grade.
 */
export const MORE_CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  p2: {
    arabic: [
      {
        id: 'p2-ar-u1',
        title: 'Reading and writing words',
        titleAr: 'قراءة وكتابة الكلمات',
        lessons: [
          {
            id: 'p2-ar-l1',
            title: 'The definite article (ال)',
            titleAr: 'أداة التعريف «ال»',
            minutes: 10,
            bodyAr: [
              '«ال» تدخل على الكلمة فتعني أننا نتكلم عن شيء معروف: «باب» أي باب ما، و«الباب» أي باب معيّن نعرفه.',
              'لاحظ الفرق: «قلم» و«القلم». الأولى أي قلم، والثانية القلم الذي أمامك.',
              'سؤال: لو قلت «القطة شربت اللبن»، هل القطة معروفة للمستمع؟',
            ],
            bodyEn: [
              'The article «ال» makes a word definite: «باب» is some door, «الباب» is the door we both know.',
              'Compare «قلم» (a pen) with «القلم» (the pen). The first is any pen, the second is a specific one.',
            ],
          },
          {
            id: 'p2-ar-l2',
            title: 'Sun and moon letters',
            titleAr: 'الحروف الشمسية والقمرية',
            minutes: 10,
            bodyAr: [
              'عند إضافة «ال» ننطق اللام مع الحروف القمرية مثل «القمر»، ولا ننطقها مع الحروف الشمسية مثل «الشمس» (ننطقها «أشّمس»).',
              'الحروف الشمسية تُدغم فيها اللام، والحروف القمرية تظهر فيها اللام ساكنة.',
              'جرّب: «الكتاب» — هل اللام ظاهرة في النطق؟',
            ],
            bodyEn: [
              'With moon letters the ل of «ال» is pronounced (القمر). With sun letters it is silent and the next letter doubles (الشمس sounds like "ash-shams").',
            ],
          },
          {
            id: 'p2-ar-l3',
            title: 'Writing a full sentence',
            titleAr: 'كتابة جملة كاملة',
            minutes: 12,
            bodyAr: [
              'الجملة الاسمية تبدأ باسم: «الولدُ يلعبُ». الجملة الفعلية تبدأ بفعل: «يلعبُ الولدُ».',
              'الفعل يتطابق مع الفاعل: «يلعبُ الولدُ» و«تلعبُ البنتُ» و«يلعبُ الأولادُ».',
              'سؤال: اكتب جملة اسمية وجملة فعلية من عندك.',
            ],
            bodyEn: [
              'A nominal sentence starts with a noun (الولدُ يلعبُ); a verbal sentence starts with a verb (يلعبُ الولدُ).',
              'The verb agrees with its subject: يلعبُ الولدُ / تلعبُ البنتُ / يلعبُ الأولادُ.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p2-ma-u1',
        title: 'Adding and subtracting to 100',
        titleAr: 'الجمع والطرح حتى ١٠٠',
        lessons: [
          {
            id: 'p2-ma-l1',
            title: 'Tens and units',
            titleAr: 'العشرات والآحاد',
            minutes: 10,
            bodyAr: [
              '٤٧ = ٤ عشرات + ٧ آحاد. عند الجمع ٤٧ + ٢٥ نجمع الآحاد أولًا (٧ + ٥ = ١٢)، فنكتب ٢ ونحمل ١ للعشرات.',
              'ثم نجمع العشرات: ٤ + ٢ + ١ = ٧. الناتج ٧٢.',
              'سؤال: ٣٦ + ٤٨ = ؟ ابدأ بالآحاد.',
            ],
            bodyEn: [
              '47 = 4 tens + 7 units. To add 47 + 25, add units first (7 + 5 = 12): write 2 and carry 1.',
              'Then tens: 4 + 2 + 1 = 7. The answer is 72.',
            ],
          },
          {
            id: 'p2-ma-l2',
            title: 'Borrowing when subtracting',
            titleAr: 'الاستلاف في الطرح',
            minutes: 10,
            bodyAr: [
              'في ٥٢ − ٣٨ لا نستطيع طرح ٨ من ٢، فنستلف عشرة من خانة العشرات: تصبح ٤ عشرات و١٢ آحادًا.',
              '١٢ − ٨ = ٤، ثم ٤ − ٣ = ١. الناتج ١٤.',
              'سؤال: ٧١ − ٢٦ = ؟',
            ],
            bodyEn: [
              'In 52 − 38 you cannot take 8 from 2, so borrow a ten: 4 tens and 12 units.',
              '12 − 8 = 4, then 4 − 3 = 1. The answer is 14.',
            ],
          },
          {
            id: 'p2-ma-l3',
            title: 'Multiplication as repeated addition',
            titleAr: 'الضرب كجمع متكرر',
            minutes: 10,
            bodyAr: [
              '٤ × ٣ تعني ٤ + ٤ + ٤: ثلاث مجموعات، كل واحدة فيها ٤. الناتج ١٢.',
              'الضرب أسرع من الجمع المتكرر، وترتيب العددين لا يغيّر الناتج: ٣ × ٤ = ٤ × ٣.',
              'سؤال: اكتب ٥ × ٢ كجمع متكرر، واحسب الناتج.',
            ],
            bodyEn: [
              '4 × 3 means 4 + 4 + 4: three groups of four, so 12.',
              'Order does not matter: 3 × 4 = 4 × 3.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p2-sc-u1',
        title: 'Animals and their homes',
        titleAr: 'الحيوانات وبيوتها',
        lessons: [
          {
            id: 'p2-sc-l1',
            title: 'Animal groups',
            titleAr: 'تصنيف الحيوانات',
            minutes: 10,
            bodyAr: [
              'نصنّف الحيوانات إلى ثدييات (ترضع صغارها)، طيور (لها ريش وبيض)، أسماك (تعيش في الماء وتتنفس بالخياشيم)، وزواحف (جلدها حرشفي).',
              'القطة ثديي، والحمامة طائر، والسمكة سمكة، والتمساح زاحف.',
              'سؤال: البطة تنتمي لأي مجموعة؟ ولماذا؟',
            ],
            bodyEn: [
              'Animals fall into groups: mammals (feed their young milk), birds (feathers and eggs), fish (gills, live in water) and reptiles (scaly skin).',
            ],
          },
          {
            id: 'p2-sc-l2',
            title: 'Food chains',
            titleAr: 'السلاسل الغذائية',
            minutes: 10,
            bodyAr: [
              'السلسلة الغذائية تبدأ بنبات (منتج)، يأكله حيوان عاشب، ويأكله حيوان لاحم.',
              'مثال: عشب ← أرنب ← ثعلب. السهم يعني «يأكله».',
              'سؤال: لو اختفى الأرنب، إيه اللي يحصل للثعلب؟',
            ],
            bodyEn: [
              'A food chain starts with a plant, eaten by a herbivore, eaten by a carnivore: grass → rabbit → fox. The arrow means "is eaten by".',
            ],
          },
          {
            id: 'p2-sc-l3',
            title: 'Weather and seasons',
            titleAr: 'الطقس والفصول',
            minutes: 10,
            bodyAr: [
              'الطقس يتغير يومًا بيوم، أما المناخ فهو حالة الجو على مدى سنوات. في مصر أربعة فصول، والصيف حار جاف والشتاء بارد ممطر.',
              'نقيس الحرارة بالترمومتر، والمطر بمقياس المطر.',
              'سؤال: إيه الفرق بين الطقس والمناخ؟',
            ],
            bodyEn: [
              'Weather changes day to day; climate is the pattern over many years. Egypt has four seasons: hot dry summers, cool rainy winters.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  p3: {
    arabic: [
      {
        id: 'p3-ar-u1',
        title: 'Sentence parts',
        titleAr: 'أجزاء الجملة',
        lessons: [
          {
            id: 'p3-ar-l1',
            title: 'Subject and predicate',
            titleAr: 'المبتدأ والخبر',
            minutes: 10,
            bodyAr: [
              'في الجملة الاسمية «الطالبُ مجتهدٌ»: «الطالبُ» مبتدأ (المتحدث عنه)، و«مجتهدٌ» خبر (ما نقوله عنه).',
              'المبتدأ مرفوع، والخبر مرفوع كذلك في الأصل.',
              'سؤال: حدّد المبتدأ والخبر في «السماءُ صافيةٌ».',
            ],
            bodyEn: [
              'In «الطالبُ مجتهدٌ» the subject (مبتدأ) is «الطالبُ» and the predicate (خبر) is «مجتهدٌ». Both are in the nominative.',
            ],
          },
          {
            id: 'p3-ar-l2',
            title: 'Masculine and feminine',
            titleAr: 'المذكر والمؤنث',
            minutes: 10,
            bodyAr: [
              'المؤنث غالبًا ينتهي بتاء التأنيث: «معلمة»، «حديقة». لكن هناك مؤنث سماعي بلا تاء: «شمس»، «يد».',
              'الصفة تتبع الاسم: «طالبٌ مجتهدٌ» و«طالبةٌ مجتهدةٌ».',
              'سؤال: «كتاب» مذكر أم مؤنث؟ و«مدرسة»؟',
            ],
            bodyEn: [
              'Feminine nouns usually end in ة (معلمة، حديقة), but some are feminine without it (شمس، يد). Adjectives follow the noun.',
            ],
          },
          {
            id: 'p3-ar-l3',
            title: 'Writing a short paragraph',
            titleAr: 'كتابة فقرة قصيرة',
            minutes: 12,
            bodyAr: [
              'الفقرة مجموعة جمل عن فكرة واحدة. تبدأ بجملة رئيسية، ثم جمل تشرحها بمثال أو سبب.',
              'مثال: «أحب القراءة. أقرأ كل يوم قبل النوم. القراءة تزيد كلماتي وتوسّع خيالي».',
              'سؤال: اكتب فقرة من ثلاث جمل عن يومك في المدرسة.',
            ],
            bodyEn: [
              'A paragraph is a group of sentences about one idea: a main sentence, then sentences that explain it with a reason or an example.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p3-ma-u1',
        title: 'Multiplication tables and division',
        titleAr: 'جدول الضرب والقسمة',
        lessons: [
          {
            id: 'p3-ma-l1',
            title: 'The 2, 5 and 10 tables',
            titleAr: 'جدول ٢ و٥ و١٠',
            minutes: 10,
            bodyAr: [
              'جدول ٢ يزيد اثنين كل مرة: ٢، ٤، ٦، ٨… وجدول ٥ ينتهي بـ٠ أو ٥ دائمًا، وجدول ١٠ نضيف صفرًا.',
              'حفظ الجداول يسرّع الحساب الذهني كثيرًا.',
              'سؤال: ٥ × ٧ = ؟ و١٠ × ٨ = ؟',
            ],
            bodyEn: [
              'The 2 table goes up by two; the 5 table always ends in 0 or 5; the 10 table just adds a zero.',
            ],
          },
          {
            id: 'p3-ma-l2',
            title: 'Division as sharing',
            titleAr: 'القسمة كتوزيع',
            minutes: 10,
            bodyAr: [
              '١٢ ÷ ٣ تعني: نوزّع ١٢ على ٣ مجموعات بالتساوي، فيكون في كل مجموعة ٤.',
              'القسمة عكس الضرب: ٣ × ٤ = ١٢، لذلك ١٢ ÷ ٣ = ٤.',
              'سؤال: ٢٠ ÷ ٥ = ؟ استخدم جدول ٥.',
            ],
            bodyEn: [
              '12 ÷ 3 means sharing 12 equally into 3 groups: 4 each. Division undoes multiplication.',
            ],
          },
          {
            id: 'p3-ma-l3',
            title: 'Fractions: halves and quarters',
            titleAr: 'الكسور: النصف والربع',
            minutes: 10,
            bodyAr: [
              'الكسر جزء من كل. لو قسمنا كعكة إلى جزأين متساويين، كل جزء = ١/٢. وإلى أربعة أجزاء، كل جزء = ١/٤.',
              '١/٢ أكبر من ١/٤ لأن الأجزاء أقل عدًدا لكن أكبر حجمًا.',
              'سؤال: لو أكلت ٢/٤ من كعكة، ده يساوي كام من النص؟',
            ],
            bodyEn: [
              'A fraction is a part of a whole: cut a cake into 2 equal parts and each is 1/2; into 4 and each is 1/4.',
              '1/2 is bigger than 1/4 because there are fewer, larger parts.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p3-sc-u1',
        title: 'Matter and water',
        titleAr: 'المادة والماء',
        lessons: [
          {
            id: 'p3-sc-l1',
            title: 'Three states of matter',
            titleAr: 'حالات المادة الثلاث',
            minutes: 10,
            bodyAr: [
              'المادة ثلاث حالات: صلبة (الجليد)، سائلة (الماء)، غازية (البخار). نفس المادة، والشكل يختلف حسب الحرارة.',
              'عند التسخين يتحول الجليد إلى ماء ثم إلى بخار، وعند التبريد يحدث العكس.',
              'سؤال: إيه اللي يحصل للبخار لو برد؟',
            ],
            bodyEn: [
              'Matter has three states: solid (ice), liquid (water), gas (steam). The same substance, different shape depending on heat.',
            ],
          },
          {
            id: 'p3-sc-l2',
            title: 'The water cycle',
            titleAr: 'دورة الماء في الطبيعة',
            minutes: 10,
            bodyAr: [
              'الشمس تبخّر ماء البحار، البخار يتكاثف في السماء ويكوّن السحاب، ثم يسقط مطرًا ويعود الماء إلى الأرض.',
              'هذه الدورة تعيد الماء النقي باستمرار.',
              'سؤال: رتّب: مطر، تبخر، تكاثف.',
            ],
            bodyEn: [
              'The sun evaporates sea water, vapour condenses into clouds, rain falls and the water returns to the ground.',
            ],
          },
          {
            id: 'p3-sc-l3',
            title: 'Air and breathing',
            titleAr: 'الهواء والتنفس',
            minutes: 10,
            bodyAr: [
              'الهواء خليط من غازات، أهمها النيتروجين والأكسجين. نستنشق الأكسجين ونخرج ثاني أكسيد الكربون.',
              'النبات في النهار يأخذ ثاني أكسيد الكربون ويخرج أكسجين، لذلك هو شريك في الهواء النظيف.',
              'سؤال: ليه الهواء مهم لكل الكائنات؟',
            ],
            bodyEn: [
              'Air is a mixture of gases, mostly nitrogen and oxygen. We breathe in oxygen and breathe out carbon dioxide; plants do the opposite in daylight.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
};
