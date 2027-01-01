import type { SubjectId, Unit } from './curriculum';

/** Grades 4–6 (upper primary). Same shape as the other curriculum modules. */
export const PRIMARY_MORE_CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  p4: {
    arabic: [
      {
        id: 'p4-ar-u1',
        title: 'Verbs and tenses',
        titleAr: 'الأفعال والأزمنة',
        lessons: [
          {
            id: 'p4-ar-l1',
            title: 'Past, present and imperative',
            titleAr: 'الماضي والمضارع والأمر',
            minutes: 12,
            bodyAr: [
              'الفعل الماضي يدل على حدث انتهى: «كتبَ». المضارع يدل على حدث جارٍ أو سيحدث: «يكتبُ». الأمر يطلب فعل شيء: «اكتبْ».',
              'علامات واضحة: الماضي يقبل «قد» و«تاء التأنيث الساكنة»، والمضارع يبدأ بأحد حروف «أنيت» (أ، ن، ي، ت)، والأمر لا يقبل شيئًا من ذلك.',
              'سؤال: صنّف: «ذهبَ»، «يذهبُ»، «اذهبْ».',
            ],
            bodyEn: [
              'The past tense reports a finished action (كتبَ); the present reports one happening or about to happen (يكتبُ); the imperative asks for it (اكتبْ).',
              'Present verbs start with one of أ، ن، ي، ت — that is the quickest test.',
            ],
          },
          {
            id: 'p4-ar-l2',
            title: 'Subject and object',
            titleAr: 'الفاعل والمفعول به',
            minutes: 12,
            bodyAr: [
              'الفاعل من قام بالفعل وهو مرفوع: «كتبَ الطالبُ الدرسَ». المفعول به من وقع عليه الفعل وهو منصوب: «الدرسَ».',
              'للعثور على الفاعل اسأل: «مَن فعل؟»، وللمفعول: «ماذا فُعل به؟».',
              'سؤال: حدّد الفاعل والمفعول في «قرأَ محمدٌ الكتابَ».',
            ],
            bodyEn: [
              'The doer (فاعل) is nominative; the thing acted on (مفعول به) is accusative: «كتبَ الطالبُ الدرسَ».',
              'Ask "who did it?" for the subject and "what was done?" for the object.',
            ],
          },
          {
            id: 'p4-ar-l3',
            title: 'Writing a short story',
            titleAr: 'كتابة قصة قصيرة',
            minutes: 15,
            bodyAr: [
              'القصة القصيرة لها بداية (شخصية ومكان وزمان)، ووسط (مشكلة)، ونهاية (حل). الترتيب الزمني هو عمودها الفقري.',
              'ابدأ بجملة تشد القارئ: «في صباح بارد، وجد سامي بابًا لم يره قبلًا».',
              'سؤال: اكتب قصة من خمس جمل فيها مشكلة وحل.',
            ],
            bodyEn: [
              'A short story has a beginning (character, place, time), a middle (a problem) and an end (a solution). Chronological order holds it together.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p4-ma-u1',
        title: 'Fractions and decimals',
        titleAr: 'الكسور والأعداد العشرية',
        lessons: [
          {
            id: 'p4-ma-l1',
            title: 'Equivalent fractions',
            titleAr: 'الكسور المتكافئة',
            minutes: 12,
            bodyAr: [
              'الكسران ١/٢ و٢/٤ متكافئان: نفس القيمة بشكلين. نضرب البسط والمقام في نفس العدد فنحصل على كسر مكافئ.',
              'التبسيط هو العكس: نقسم البسط والمقام على القاسم المشترك. ٦/٨ = ٣/٤.',
              'سؤال: بسّط ٩/١٢.',
            ],
            bodyEn: [
              '1/2 and 2/4 are equivalent: same value, different form. Multiply or divide top and bottom by the same number.',
              'Simplifying is the reverse: 6/8 = 3/4.',
            ],
          },
          {
            id: 'p4-ma-l2',
            title: 'Decimals and place value',
            titleAr: 'الأعداد العشرية والقيمة المكانية',
            minutes: 12,
            bodyAr: [
              'بعد الفاصلة العشرية تأتي الأعشار ثم الأجزاء من المئة: في ٣٫٤٧ الرقم ٤ يعني ٤ أعشار، و٧ يعني ٧ أجزاء من المئة.',
              '٣٫٤٧ = ٣ + ٠٫٤ + ٠٫٠٧. لذلك ٣٫٤٧ أكبر من ٣٫٤ لأن الجزء من المئة يزيد.',
              'سؤال: أي أكبر: ٢٫٥ أم ٢٫٤٩؟',
            ],
            bodyEn: [
              'After the decimal point come tenths, then hundredths: in 3.47 the 4 means four tenths and the 7 means seven hundredths.',
              '3.47 = 3 + 0.4 + 0.07, so it is larger than 3.4.',
            ],
          },
          {
            id: 'p4-ma-l3',
            title: 'Perimeter and area',
            titleAr: 'المحيط والمساحة',
            minutes: 12,
            bodyAr: [
              'المحيط هو طول الحدود الخارجية: للمستطيل = ٢ × (الطول + العرض). المساحة هي ما بداخل الشكل: الطول × العرض.',
              'مستطيل ٥ سم × ٣ سم: محيطه ١٦ سم، ومساحته ١٥ سم².',
              'سؤال: مربع ضلعه ٤ سم — احسب المحيط والمساحة.',
            ],
            bodyEn: [
              'Perimeter is the distance around: rectangle = 2 × (length + width). Area is the space inside: length × width.',
              'A 5 cm × 3 cm rectangle has perimeter 16 cm and area 15 cm².',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p4-sc-u1',
        title: 'The human body and electricity',
        titleAr: 'جسم الإنسان والكهرباء',
        lessons: [
          {
            id: 'p4-sc-l1',
            title: 'The digestive system',
            titleAr: 'الجهاز الهضمي',
            minutes: 12,
            bodyAr: [
              'يبدأ الهضم في الفم بالمضغ واللعاب، ثم يمر الطعام في المريء إلى المعدة، ثم الأمعاء الدقيقة حيث تُمتص المواد الغذائية، ثم الأمعاء الغليظة.',
              'كل عضو له وظيفة محددة، وأي خلل فيها يؤثر على استفادة الجسم من الطعام.',
              'سؤال: أين تُمتص معظم المواد الغذائية؟',
            ],
            bodyEn: [
              'Digestion starts in the mouth, continues in the stomach, and most nutrients are absorbed in the small intestine.',
            ],
          },
          {
            id: 'p4-sc-l2',
            title: 'Simple electric circuits',
            titleAr: 'الدوائر الكهربائية البسيطة',
            minutes: 12,
            bodyAr: [
              'الدائرة الكهربائية تحتاج مصدرًا (بطارية)، وأسلاكًا، ومصباحًا أو جهازًا، ومفتاحًا. لو انقطع أي جزء لا يمر التيار.',
              'المواد الموصلة تسمح بمرور الكهرباء مثل النحاس، والعازلة تمنعها مثل البلاستيك.',
              'سؤال: ليه أسلاك الكهرباء مغطاة بالبلاستيك؟',
            ],
            bodyEn: [
              'A simple circuit needs a source, wires, a load and a switch. Break any part and the current stops.',
              'Conductors (copper) let current pass; insulators (plastic) block it.',
            ],
          },
          {
            id: 'p4-sc-l3',
            title: 'How plants make food',
            titleAr: 'كيف تصنع النبتة غذاءها',
            minutes: 12,
            bodyAr: [
              'البناء الضوئي يحدث في الأوراق: النبتة تأخذ ثاني أكسيد الكربون من الهواء والماء من الجذور، وبضوء الشمس تصنع سكرًا وتخرج أكسجين.',
              'لذلك النبتة تحتاج ضوءًا وماءً وهواءً، وبدون أحدها تتوقف العملية.',
              'سؤال: اكتب معادلة البناء الضوئي بالكلمات.',
            ],
            bodyEn: [
              'Photosynthesis happens in the leaves: carbon dioxide from air plus water from the roots, powered by sunlight, gives sugar and oxygen.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  p5: {
    arabic: [
      {
        id: 'p5-ar-u1',
        title: 'Grammar in depth',
        titleAr: 'قواعد متقدمة',
        lessons: [
          {
            id: 'p5-ar-l1',
            title: 'The hamza',
            titleAr: 'الهمزة: قطع ووصل',
            minutes: 12,
            bodyAr: [
              'همزة القطع تُنطق دائمًا وتُكتب «أ»، وهمزة الوصل تُنطق في البداية فقط وتسقط في الوصل وتُكتب «ا» بلا رأس.',
              'أمثلة: «أحمد» همزة قطع، «استمع» همزة وصل. اختبر ب«و»: «وأحمد» تُنطق، «واستمع» لا تُنطق الهمزة.',
              'سؤال: «انطلق» — همزة قطع أم وصل؟',
            ],
            bodyEn: [
              'Hamzat al-qat‘ is always pronounced and written أ; hamzat al-wasl is pronounced only at the start and disappears when joined (ا).',
            ],
          },
          {
            id: 'p5-ar-l2',
            title: 'Pronouns',
            titleAr: 'الضمائر',
            minutes: 12,
            bodyAr: [
              'الضمائر المنفصلة: أنا، أنت، هو، هي، نحن، أنتم، هم. المتصلة تتصل بالفعل أو الاسم: «كتبتُ»، «كتابه».',
              'الضمير يحل محل الاسم تكرارًا ويجعل الكلام أخف: بدل «محمد ذهب، محمد عاد» نقول «محمد ذهب وعاد».',
              'سؤال: استبدل «الطالبات» بضمير في جملة.',
            ],
            bodyEn: [
              'Detached pronouns stand alone (أنا، هو، نحن); attached pronouns join the verb or noun (كتبتُ، كتابه).',
            ],
          },
          {
            id: 'p5-ar-l3',
            title: 'Functional writing',
            titleAr: 'التعبير الوظيفي: الرسالة',
            minutes: 15,
            bodyAr: [
              'الرسالة لها تحية في البداية، ومقدمة قصيرة، وصلب الرسالة، وخاتمة، وتوقيع.',
              'اللغة تختلف حسب المرسل إليه: رسمية للمدرسة، وأبسط لصديق.',
              'سؤال: اكتب رسالة قصيرة لمعلمك تطلب فيها تمديد موعد الواجب.',
            ],
            bodyEn: [
              'A letter has a greeting, a short opening, the body, a closing and a signature. The register changes with the reader.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p5-ma-u1',
        title: 'Big numbers and angles',
        titleAr: 'الأعداد الكبيرة والزوايا',
        lessons: [
          {
            id: 'p5-ma-l1',
            title: 'Multiplying by two digits',
            titleAr: 'الضرب في عدد من رقمين',
            minutes: 12,
            bodyAr: [
              'لضرب ٢٣ × ١٤: نضرب ٢٣ × ٤ = ٩٢، ثم ٢٣ × ١٠ = ٢٣٠، ثم نجمع ٣٢٢.',
              'الخطوة الثانية منزاحة خانة إلى اليسار لأننا نضرب في عشرات لا آحاد.',
              'سؤال: ٣٤ × ١٢ = ؟',
            ],
            bodyEn: [
              'To multiply 23 × 14: 23 × 4 = 92, then 23 × 10 = 230; add to get 322.',
            ],
          },
          {
            id: 'p5-ma-l2',
            title: 'Angles and triangles',
            titleAr: 'الزوايا والمثلثات',
            minutes: 12,
            bodyAr: [
              'الزاوية القائمة ٩٠°، والحادة أقل من ٩٠°، والمنفرجة بين ٩٠° و١٨٠°. مجموع زوايا المثلث ١٨٠° دائمًا.',
              'لو مثلث زاويتاه ٦٠° و٥٠°، فالثالثة ٧٠°.',
              'سؤال: مثلث زاويتاه ٩٠° و٤٥° — ما الثالثة؟',
            ],
            bodyEn: [
              'A right angle is 90°, acute is less, obtuse is between 90° and 180°. The angles of any triangle add to 180°.',
            ],
          },
          {
            id: 'p5-ma-l3',
            title: 'Percentages in daily life',
            titleAr: 'النسبة المئوية في الحياة',
            minutes: 12,
            bodyAr: [
              'النسبة المئوية جزء من مئة: ٢٥٪ تعني ٢٥ من كل ١٠٠، أي الربع.',
              'خصم ٢٠٪ على ١٥٠ جنيهًا = ٣٠ جنيهًا، فالسعر ١٢٠.',
              'سؤال: سعر ٨٠ جنيهًا عليه خصم ١٠٪ — كم تدفع؟',
            ],
            bodyEn: [
              'A percentage is a part of one hundred: 25% is a quarter. 20% off 150 is 30 off, so you pay 120.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p5-sc-u1',
        title: 'Cells, forces and space',
        titleAr: 'الخلايا والقوى والفضاء',
        lessons: [
          {
            id: 'p5-sc-l1',
            title: 'The cell',
            titleAr: 'الخلية وحدة بناء الكائن الحي',
            minutes: 12,
            bodyAr: [
              'الخلية أصغر وحدة بناء في الكائن الحي. لها غشاء يحيط بها، ونواة تحمل المعلومات الوراثية، وسيتوبلازم تحدث فيه التفاعلات.',
              'الخلية النباتية تختلف عن الحيوانية في وجود جدار خلوي وبلاستيدات خضراء.',
              'سؤال: ما الفرق الأساسي بين الخلية النباتية والحيوانية؟',
            ],
            bodyEn: [
              'The cell is the smallest unit of life: membrane, nucleus with genetic information, and cytoplasm where reactions happen.',
              'Plant cells add a cell wall and chloroplasts.',
            ],
          },
          {
            id: 'p5-sc-l2',
            title: 'Forces and motion',
            titleAr: 'القوى والحركة',
            minutes: 12,
            bodyAr: [
              'القوة دفع أو سحب يغيّر حركة الجسم أو شكله. تقاس بالنيوتن.',
              'الجاذبية تسحب الأجسام نحو الأرض، والاحتكاك يقاوم الحركة بين سطحين.',
              'سؤال: ليه الكرة تتوقف تدريجيًا على الأرض؟',
            ],
            bodyEn: [
              'A force is a push or pull that changes motion or shape, measured in newtons. Gravity pulls down; friction resists sliding.',
            ],
          },
          {
            id: 'p5-sc-l3',
            title: 'The solar system',
            titleAr: 'المجموعة الشمسية',
            minutes: 12,
            bodyAr: [
              'الشمس نجم في مركز مجموعتنا، وحولها ثمانية كواكب تدور في مدارات. الأرض الثالثة بعدًا عن الشمس.',
              'الكواكب الأقرب للشمس صخرية، والأبعد غازية ضخمة.',
              'سؤال: ليه السنة على الأرض ٣٦٥ يومًا؟',
            ],
            bodyEn: [
              'The Sun is the star at the centre; eight planets orbit it. Earth is third from the Sun.',
              'Inner planets are rocky; outer planets are gas giants.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  p6: {
    arabic: [
      {
        id: 'p6-ar-u1',
        title: 'Advanced grammar and writing',
        titleAr: 'نحو متقدم وكتابة',
        lessons: [
          {
            id: 'p6-ar-l1',
            title: 'Kana and its sisters',
            titleAr: 'كان وأخواتها',
            minutes: 12,
            bodyAr: [
              '«كان» وأخواتها (أصبح، ظل، صار، ليس) تدخل على الجملة الاسمية فترفع المبتدأ ويسمى اسمها، وتنصب الخبر ويسمى خبرها.',
              '«الجوُّ باردٌ» ← «كان الجوُّ باردًا».',
              'سؤال: أدخل «أصبح» على «الطالبُ نشيطٌ».',
            ],
            bodyEn: [
              'كان and its sisters raise the subject (اسمها) and put the predicate in the accusative (خبرها): الجوُّ باردٌ → كان الجوُّ باردًا.',
            ],
          },
          {
            id: 'p6-ar-l2',
            title: 'Relative pronouns',
            titleAr: 'الأسماء الموصولة',
            minutes: 12,
            bodyAr: [
              'الأسماء الموصولة تربط جملة بوصف: الذي، التي، اللذان، اللتان، الذين، اللاتي.',
              '«الطالب الذي نجح فرح» — «الذي نجح» صلة الموصول تصف الطالب.',
              'سؤال: اربط: «قرأت كتابًا» + «الكتاب مفيد» باستخدام الذي.',
            ],
            bodyEn: [
              'Relative pronouns (الذي، التي، الذين…) join a describing clause to a noun: الطالب الذي نجح فرح.',
            ],
          },
          {
            id: 'p6-ar-l3',
            title: 'Writing an essay',
            titleAr: 'كتابة مقال',
            minutes: 15,
            bodyAr: [
              'المقال مقدمة، وفقرات جسم كل فقرة فكرة واحدة بدليل، وخاتمة تلخص.',
              'استخدم أدوات الربط: «لذلك»، «بالإضافة إلى»، «من ناحية أخرى» لتنظيم الأفكار.',
              'سؤال: اكتب مقالًا قصيرًا عن فوائد القراءة.',
            ],
            bodyEn: [
              'An essay has an introduction, body paragraphs (one idea each with evidence) and a conclusion. Linking words hold it together.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p6-ma-u1',
        title: 'Ratio, average and volume',
        titleAr: 'النسبة والمتوسط والحجم',
        lessons: [
          {
            id: 'p6-ma-l1',
            title: 'Ratios',
            titleAr: 'النسبة',
            minutes: 12,
            bodyAr: [
              'النسبة تقارن كميتين: ٣ : ٥ تعني لكل ٣ من الأولى ٥ من الثانية.',
              'لو خلطنا عصيرًا بنسبة ١ : ٤ ماءً إلى شراب، فكل كوب شراب يحتاج ٤ أكواب ماء.',
              'سؤال: نسبة الأولاد للبنات ٢ : ٣ وعدد البنات ١٢ — كم الأولاد؟',
            ],
            bodyEn: [
              'A ratio compares two amounts: 3 : 5 means for every 3 of the first there are 5 of the second.',
            ],
          },
          {
            id: 'p6-ma-l2',
            title: 'The mean',
            titleAr: 'المتوسط الحسابي',
            minutes: 12,
            bodyAr: [
              'المتوسط = مجموع القيم ÷ عددها. درجات ٨ و١٠ و١٢: المتوسط = ٣٠ ÷ ٣ = ١٠.',
              'المتوسط يخبرنا بالقيمة «النموذجية» لكنه يتأثر بالقيم الشاذة جدًا.',
              'سؤال: احسب متوسط ٥ و٧ و٩ و١١.',
            ],
            bodyEn: [
              'Mean = total ÷ count. Scores 8, 10, 12 give a mean of 10.',
            ],
          },
          {
            id: 'p6-ma-l3',
            title: 'Volume of cuboids',
            titleAr: 'حجم متوازي المستطيلات',
            minutes: 12,
            bodyAr: [
              'الحجم = الطول × العرض × الارتفاع. صندوق ٤ × ٣ × ٢ سم حجمه ٢٤ سم³.',
              'الحجم يقاس بوحدات مكعبة، والمساحة بوحدات مربعة.',
              'سؤال: مكعب ضلعه ٣ سم — ما حجمه؟',
            ],
            bodyEn: [
              'Volume = length × width × height. A 4 × 3 × 2 cm box holds 24 cm³.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p6-sc-u1',
        title: 'Energy and the body',
        titleAr: 'الطاقة والجسم',
        lessons: [
          {
            id: 'p6-sc-l1',
            title: 'Forms of energy',
            titleAr: 'صور الطاقة',
            minutes: 12,
            bodyAr: [
              'الطاقة صور: حركية (جسم متحرك)، كامنة (جسم مرتفع أو مضغوط)، حرارية، ضوئية، كهربائية، وكيميائية في الطعام والوقود.',
              'الطاقة لا تفنى لكنها تتحول: في المصباح تتحول الكهرباء إلى ضوء وحرارة.',
              'سؤال: في الدراجة، أي طاقة تتحول إلى أي طاقة؟',
            ],
            bodyEn: [
              'Energy comes as motion, stored (potential), heat, light, electrical and chemical. It is never destroyed, only converted.',
            ],
          },
          {
            id: 'p6-sc-l2',
            title: 'Plant reproduction',
            titleAr: 'تكاثر النبات',
            minutes: 12,
            bodyAr: [
              'التكاثر الجنسي في النبات يحدث بالزهرة: التلقيح ثم الإخصاب ثم تكوين الثمرة والبذرة.',
              'الحشرات والرياح تنقل حبوب اللقاح من زهرة إلى أخرى.',
              'سؤال: إيه اللي يحصل بعد التلقيح؟',
            ],
            bodyEn: [
              'Sexual reproduction in plants runs through the flower: pollination, fertilisation, then fruit and seed.',
            ],
          },
          {
            id: 'p6-sc-l3',
            title: 'The circulatory system',
            titleAr: 'الجهاز الدوري',
            minutes: 12,
            bodyAr: [
              'القلب مضخة تدفع الدم في الشرايين والأوردة والشعيرات. الدم ينقل الأكسجين والغذاء إلى الخلايا ويعيد ثاني أكسيد الكربون.',
              'الدورة الصغرى بين القلب والرئتين، والكبرى بين القلب وباقي الجسم.',
              'سؤال: ليه الشرايين جدرانها أسمك من الأوردة؟',
            ],
            bodyEn: [
              'The heart pumps blood through arteries, veins and capillaries, carrying oxygen and food to cells and carbon dioxide away.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
};
