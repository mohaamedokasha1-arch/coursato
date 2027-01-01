import type { SubjectId, Unit } from './curriculum';

/** Grades 7–9 (preparatory). */
export const PREP_CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  m1: {
    arabic: [
      {
        id: 'm1-ar-u1',
        title: 'Sentence analysis',
        titleAr: 'إعراب الجملة',
        lessons: [
          {
            id: 'm1-ar-l1',
            title: 'Inna and its sisters',
            titleAr: 'إنّ وأخواتها',
            minutes: 12,
            bodyAr: [
              '«إنّ» وأخواتها (أنّ، كأنّ، لكنّ، ليت، لعلّ) عكس «كان»: تنصب المبتدأ ويسمى اسمها، وترفع الخبر ويسمى خبرها.',
              '«الطالبُ مجتهدٌ» ← «إنّ الطالبَ مجتهدٌ». لاحظ حركة الاسم: صارت منصوبة.',
              'سؤال: أدخل «لعلّ» على «المطرُ قادمٌ».',
            ],
            bodyEn: [
              'إنّ and its sisters do the opposite of كان: they make the subject accusative (اسمها) and keep the predicate nominative (خبرها).',
            ],
          },
          {
            id: 'm1-ar-l2',
            title: 'The object of a verb',
            titleAr: 'المفعول به وأنواعه',
            minutes: 12,
            bodyAr: [
              'المفعول به اسم منصوب يقع عليه فعل الفاعل: «قرأَ الطالبُ الدرسَ».',
              'قد يكون ظاهرًا أو ضميرًا متصلًا: «قرأتُه»، أو جملة: «قال إنه مسافر».',
              'سؤال: استخرج المفعول به في «شرب الطفلُ اللبنَ».',
            ],
            bodyEn: [
              'The direct object is an accusative noun receiving the action: قرأَ الطالبُ الدرسَ. It can be a noun, an attached pronoun or a clause.',
            ],
          },
          {
            id: 'm1-ar-l3',
            title: 'Writing a report',
            titleAr: 'كتابة تقرير',
            minutes: 15,
            bodyAr: [
              'التقرير وثيقة تنقل معلومات عن موضوع: عنوان، مقدمة قصيرة، معلومات مرتبة في نقاط أو فقرات، ثم خلاصة.',
              'اللغة في التقرير محايدة ودقيقة، بلا مبالغة أو رأي شخصي إلا في قسم منفصل.',
              'سؤال: اكتب تقريرًا من ثلاثة أسطر عن زيارة مدرسية.',
            ],
            bodyEn: [
              'A report carries information: title, short introduction, ordered findings, conclusion. Its language is neutral and precise.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'm1-ma-u1',
        title: 'Integers and algebra',
        titleAr: 'الأعداد الصحيحة والجبر',
        lessons: [
          {
            id: 'm1-ma-l1',
            title: 'Negative numbers',
            titleAr: 'الأعداد السالبة',
            minutes: 12,
            bodyAr: [
              'الأعداد السالبة تقع يسار الصفر على خط الأعداد. −٥ أصغر من −٢ لأنها أبعد عن الصفر في الاتجاه السالب.',
              'جمع عدد سالب = طرح: ٧ + (−٣) = ٤. طرح عدد سالب = جمع: ٧ − (−٣) = ١٠.',
              'سؤال: احسب −٤ + ٩، و −٦ − (−٢).',
            ],
            bodyEn: [
              'Negative numbers sit left of zero: −5 < −2. Adding a negative subtracts; subtracting a negative adds.',
            ],
          },
          {
            id: 'm1-ma-l2',
            title: 'Solving simple equations',
            titleAr: 'حل المعادلات البسيطة',
            minutes: 12,
            bodyAr: [
              'المعادلة مثل الميزان: ما تفعله في طرف تفعله في الآخر. لحل ٢س + ٣ = ١١: اطرح ٣ من الطرفين (٢س = ٨)، ثم اقسم على ٢ (س = ٤).',
              'تحقق دائمًا بالتعويض: ٢ × ٤ + ٣ = ١١ ✔',
              'سؤال: حل ٣س − ٥ = ١٠.',
            ],
            bodyEn: [
              'An equation is a balance: do the same to both sides. 2x + 3 = 11 → 2x = 8 → x = 4. Always substitute back to check.',
            ],
          },
          {
            id: 'm1-ma-l3',
            title: 'Area of triangles and circles',
            titleAr: 'مساحة المثلث والدائرة',
            minutes: 12,
            bodyAr: [
              'مساحة المثلث = ½ × القاعدة × الارتفاع. مثلث قاعدته ٦ وارتفاعه ٤ مساحته ١٢.',
              'مساحة الدائرة = π × نصف القطر². نصف قطر ٣ ← ٩π ≈ ٢٨٫٣.',
              'سؤال: مثلث قاعدته ١٠ وارتفاعه ٥ — احسب مساحته.',
            ],
            bodyEn: [
              'Triangle area = ½ × base × height. Circle area = πr².',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'm1-sc-u1',
        title: 'Matter and mixtures',
        titleAr: 'المادة والمخاليط',
        lessons: [
          {
            id: 'm1-sc-l1',
            title: 'Elements, compounds, mixtures',
            titleAr: 'العنصر والمركب والمخلوط',
            minutes: 12,
            bodyAr: [
              'العنصر مادة من نوع واحد من الذرات مثل الحديد. المركب اتحاد كيميائي بنسب ثابتة مثل الماء. المخلوط تجاور بلا اتحاد كيميائي مثل ماء وملح.',
              'فصل المخاليط يكون بطرق فيزيائية (ترشيح، تبخير)، وفصل المركبات يحتاج تفاعلًا كيميائيًا.',
              'سؤال: ماء وملح مخلوط أم مركب؟',
            ],
            bodyEn: [
              'An element is one kind of atom; a compound is a fixed chemical union; a mixture is substances together without bonding.',
              'Mixtures separate physically; compounds need a chemical reaction.',
            ],
          },
          {
            id: 'm1-sc-l2',
            title: 'States and changes of state',
            titleAr: 'تغيرات حالة المادة',
            minutes: 12,
            bodyAr: [
              'الانصهار صلب ← سائل، والتبخر سائل ← غاز، والتكاثف غاز ← سائل، والتجمد سائل ← صلب.',
              'أثناء تغير الحالة تبقى الحرارة مستهلكة في كسر الروابط، فلا ترتفع درجة الحرارة.',
              'سؤال: ليه الماء يغلي عند ١٠٠° في الضغط العادي؟',
            ],
            bodyEn: [
              'Melting, evaporation, condensation and freezing are state changes. During a change the temperature stays flat because heat goes into breaking bonds.',
            ],
          },
          {
            id: 'm1-sc-l3',
            title: 'The periodic table',
            titleAr: 'الجدول الدوري',
            minutes: 12,
            bodyAr: [
              'يرتب الجدول الدوري العناصر حسب العدد الذري. الصفوف تسمى الدورات، والأعمدة تسمى المجموعات، ولعناصر المجموعة خصائص متشابهة.',
              'الفلزات يسار الجدول، واللافلزات يمينه، والغازات النبيلة في العمود الأخير.',
              'سؤال: لماذا تتشابه عناصر المجموعة الواحدة؟',
            ],
            bodyEn: [
              'The periodic table orders elements by atomic number. Rows are periods, columns are groups, and a group shares chemical properties.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  m2: {
    arabic: [
      {
        id: 'm2-ar-u1',
        title: 'Style and rhetoric',
        titleAr: 'البلاغة والأسلوب',
        lessons: [
          {
            id: 'm2-ar-l1',
            title: 'Simile and metaphor',
            titleAr: 'التشبيه والاستعارة',
            minutes: 12,
            bodyAr: [
              'التشبيه يذكر أداة: «كأنّ العلمَ نورٌ». الاستعارة تحذف الأداة فتنقل المعنى: «العلمُ نورٌ».',
              'الاستعارة أقوى لأنها تجعل الصورة هي الحقيقة في ذهن القارئ.',
              'سؤال: حوّل «الوقت كالسيف» إلى استعارة.',
            ],
            bodyEn: [
              'A simile names the comparison (العلم كالنور); a metaphor removes the tool and asserts it (العلمُ نورٌ), which is stronger.',
            ],
          },
          {
            id: 'm2-ar-l2',
            title: 'Active and passive voice',
            titleAr: 'المبني للمعلوم والمبني للمجهول',
            minutes: 12,
            bodyAr: [
              'المبني للمعلوم يذكر الفاعل: «كتب الطالبُ الدرسَ». المبني للمجهول يحذفه: «كُتِبَ الدرسُ».',
              'عند البناء للمجهول يتغير شكل الفعل: يُضم أوله ويُكسر ما قبل آخره في الماضي، ويُضم أوله في المضارع.',
              'سؤال: حوّل «شرب الطفلُ اللبنَ» إلى مبني للمجهول.',
            ],
            bodyEn: [
              'Active voice names the doer; passive voice drops it and changes the verb: كتب الطالبُ الدرسَ → كُتِبَ الدرسُ.',
            ],
          },
          {
            id: 'm2-ar-l3',
            title: 'Writing an argument',
            titleAr: 'كتابة مقال حجاجي',
            minutes: 15,
            bodyAr: [
              'المقال الحجاجي يطرح رأيًا ويدعمه بأدلة: فكرة، دليل، شرح، ثم ربط بالفكرة التالية.',
              'اعترف بالرأي المخالف وردّ عليه — هذا يقوّي حجتك ولا يضعفها.',
              'سؤال: اكتب مقدمة مقال عن أهمية الوقت.',
            ],
            bodyEn: [
              'An argument essay states a claim and supports it: point, evidence, explanation, link. Acknowledging the other side strengthens it.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'm2-ma-u1',
        title: 'Proportion and geometry',
        titleAr: 'التناسب والهندسة',
        lessons: [
          {
            id: 'm2-ma-l1',
            title: 'Direct and inverse proportion',
            titleAr: 'التناسب الطردي والعكسي',
            minutes: 12,
            bodyAr: [
              'في التناسب الطردي تزيد الكميتان معًا: ٣ أقلام بـ١٥ جنيهًا، ف٦ أقلام بـ٣٠. النسبة ثابتة.',
              'في التناسب العكسي تزيد واحدة فتنقص الأخرى: عمال أكثر ← وقت أقل. حاصل الضرب ثابت.',
              'سؤال: ٤ عمال ينهون العمل في ٦ أيام — ٣ عمال في كم يوم؟',
            ],
            bodyEn: [
              'Direct proportion: both grow together with a constant ratio. Inverse proportion: one grows as the other falls, with a constant product.',
            ],
          },
          {
            id: 'm2-ma-l2',
            title: 'Pythagoras',
            titleAr: 'نظرية فيثاغورس',
            minutes: 12,
            bodyAr: [
              'في المثلث القائم: مربع الوتر = مجموع مربعي الضلعين الآخرين. ٣ و٤ ← الوتر ٥ لأن ٩ + ١٦ = ٢٥.',
              'تُستخدم لإيجاد طول ضلع مجهول أو للتأكد أن مثلثًا قائم.',
              'سؤال: ضلعان ٦ و٨ — كم الوتر؟',
            ],
            bodyEn: [
              'In a right triangle the square of the hypotenuse equals the sum of the squares of the other two sides: 3, 4 → 5.',
            ],
          },
          {
            id: 'm2-ma-l3',
            title: 'Volume of prisms',
            titleAr: 'حجم المنشور',
            minutes: 12,
            bodyAr: [
              'حجم المنشور = مساحة القاعدة × الارتفاع. منشور قاعدته مثلث مساحته ١٢ وارتفاعه ٥ حجمه ٦٠.',
              'الوحدة مكعبة: سم³.',
              'سؤال: منشور قاعدته ٢٠ سم² وارتفاعه ٧ — احسب الحجم.',
            ],
            bodyEn: [
              'Prism volume = base area × height. A prism with base area 12 and height 5 holds 60 cubic units.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'm2-sc-u1',
        title: 'Light, sound and heat',
        titleAr: 'الضوء والصوت والحرارة',
        lessons: [
          {
            id: 'm2-sc-l1',
            title: 'Reflection and refraction',
            titleAr: 'الانعكاس والانكسار',
            minutes: 12,
            bodyAr: [
              'الانعكاس ارتداد الضوء عن سطح: زاوية السقوط = زاوية الانعكاس. لذلك نرى صورتنا في المرآة.',
              'الانكسار تغيّر اتجاه الضوء عند انتقاله بين وسطين مختلفين، مثل الهواء والماء — لذلك يبدو القلم مكسورًا في الكوب.',
              'سؤال: ليه بركة الماء تبدو أعمق مما هي؟',
            ],
            bodyEn: [
              'Reflection bounces light off a surface (angle in = angle out). Refraction bends light when it crosses between media, which is why a straw looks broken in water.',
            ],
          },
          {
            id: 'm2-sc-l2',
            title: 'Sound waves',
            titleAr: 'أمواج الصوت',
            minutes: 12,
            bodyAr: [
              'الصوت موجة ميكانيكية تحتاج وسطًا، لذلك لا ينتقل في الفراغ. سرعته في الهواء نحو ٣٤٠ م/ث.',
              'التردد يحدد حدة الصوت، والسعة تحدد علوه. الصدى انعكاس الصوت.',
              'سؤال: ليه نسمع الرعد بعد رؤية البرق؟',
            ],
            bodyEn: [
              'Sound is a mechanical wave needing a medium, so it cannot cross a vacuum. Frequency sets pitch, amplitude sets loudness.',
            ],
          },
          {
            id: 'm2-sc-l3',
            title: 'Heat transfer',
            titleAr: 'انتقال الحرارة',
            minutes: 12,
            bodyAr: [
              'الحرارة تنتقل بالتوصيل (في المواد الصلبة)، والحمل (في السوائل والغازات)، والإشعاع (بلا وسط).',
              'المعادن موصلة جيدة، والخشب والبلاستيك عازلة.',
              'سؤال: ليه مقبض المقلاة بلاستيك؟',
            ],
            bodyEn: [
              'Heat moves by conduction (solids), convection (fluids) and radiation (no medium). Metals conduct well; wood and plastic insulate.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  m3: {
    arabic: [
      {
        id: 'm3-ar-u1',
        title: 'Advanced reading and writing',
        titleAr: 'قراءة وكتابة متقدمة',
        lessons: [
          {
            id: 'm3-ar-l1',
            title: 'Figures of speech in poetry',
            titleAr: 'الصور الفنية في الشعر',
            minutes: 12,
            bodyAr: [
              'الصورة الفنية تنقل إحساسًا لا مجرد معلومة: «الليل يزحف» تجعل الليل كائنًا يتحرك.',
              'اقرأ البيت واسأل: ما الشيء الذي شُبِّه؟ وبماذا؟ وما الإحساس الذي يصل؟',
              'سؤال: اشرح صورة «الشمس تبتسم» في بيت من عندك.',
            ],
            bodyEn: [
              'A poetic image carries feeling, not just information: «الليل يزحف» makes night a moving creature.',
            ],
          },
          {
            id: 'm3-ar-l2',
            title: 'Summary writing',
            titleAr: 'كتابة ملخص',
            minutes: 15,
            bodyAr: [
              'الملخص يعيد أهم الأفكار بكلماتك وبعدد أقل من الكلمات، بنفس الترتيب المنطقي.',
              'احذف الأمثلة والتفاصيل الثانوية، واحتفظ بالفكرة الرئيسية لكل فقرة.',
              'سؤال: لخّص فقرة من كتابك في سطرين.',
            ],
            bodyEn: [
              'A summary restates the main ideas in your own words, in fewer words, keeping the logical order.',
            ],
          },
          {
            id: 'm3-ar-l3',
            title: 'Exam essay technique',
            titleAr: 'مهارة كتابة موضوع التعبير',
            minutes: 15,
            bodyAr: [
              'قبل الكتابة: اقرأ المطلوب، ارسم أفكارك في نقاط، حدّد مقدمة وخاتمة.',
              'أثناء الكتابة: فقرة لكل فكرة، وأدوات ربط بينها. بعد الكتابة: راجع الإملاء والنحو.',
              'سؤال: خطط لموضوع «أثر التكنولوجيا على التعليم» في خمس نقاط.',
            ],
            bodyEn: [
              'Plan first (points, introduction, conclusion), write one idea per paragraph with linking words, then proofread grammar and spelling.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'm3-ma-u1',
        title: 'Algebra and statistics',
        titleAr: 'الجبر والإحصاء',
        lessons: [
          {
            id: 'm3-ma-l1',
            title: 'Expanding and factorising',
            titleAr: 'فك الأقواس والتحليل',
            minutes: 12,
            bodyAr: [
              'فك القوس: ٣(س + ٢) = ٣س + ٦. اضرب كل حد داخل القوس في العدد خارجه.',
              'التحليل عكسه: ٣س + ٦ = ٣(س + ٢). ابحث عن العامل المشترك الأكبر.',
              'سؤال: فك ٥(٢س − ٣).',
            ],
            bodyEn: [
              'Expand by multiplying each term inside the bracket: 3(x + 2) = 3x + 6. Factorising reverses it by taking out the common factor.',
            ],
          },
          {
            id: 'm3-ma-l2',
            title: 'Simultaneous equations',
            titleAr: 'حل معادلتين معًا',
            minutes: 12,
            bodyAr: [
              'عندنا معادلتان ومجهولان. الحل بالحذف: اجعل معامل أحد المجهولين متساويًا ثم اطرح المعادلتين.',
              'مثال: س + ص = ٧، س − ص = ١ ← بجمع المعادلتين ٢س = ٨، س = ٤، ص = ٣.',
              'سؤال: حل س + ص = ١٠، س − ص = ٢.',
            ],
            bodyEn: [
              'Two equations, two unknowns: match one coefficient then add or subtract to eliminate it.',
            ],
          },
          {
            id: 'm3-ma-l3',
            title: 'Probability',
            titleAr: 'الاحتمال',
            minutes: 12,
            bodyAr: [
              'الاحتمال = عدد النواتج المواتية ÷ عدد النواتج الكلية. احتمال ظهور ٣ عند رمي حجر = ١/٦.',
              'الاحتمال بين ٠ (مستحيل) و١ (مؤكد)، ومجموع احتمالات كل النواتج = ١.',
              'سؤال: احتمال ظهور عدد زوجي عند رمي حجر؟',
            ],
            bodyEn: [
              'Probability = favourable outcomes ÷ total outcomes. A die showing 3 has probability 1/6.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'm3-sc-u1',
        title: 'Genetics and ecology',
        titleAr: 'الوراثة والبيئة',
        lessons: [
          {
            id: 'm3-sc-l1',
            title: 'Inheritance',
            titleAr: 'الوراثة والجينات',
            minutes: 12,
            bodyAr: [
              'الجينات تحمل صفات تنتقل من الآباء للأبناء. كل صفة يحددها جينان، واحد من كل أب.',
              'الجين السائد يظهر لو وُجد مرة واحدة، والمتنحي يظهر فقط لو وُجد مرتين.',
              'سؤال: ليه الطفل قد يشبه جده ولا يشبه أبويه؟',
            ],
            bodyEn: [
              'Genes carry inherited traits; each trait comes from two alleles, one from each parent. A dominant allele shows with one copy, a recessive needs two.',
            ],
          },
          {
            id: 'm3-sc-l2',
            title: 'Ecosystems',
            titleAr: 'النظام البيئي',
            minutes: 12,
            bodyAr: [
              'النظام البيئي مجتمع من كائنات حية وبيئة غير حية تتفاعل معًا. المنتجات تصنع الغذاء، والمستهلكات تأكله، والمحللات تعيد العناصر للتربة.',
              'أي خلل في حلقة يؤثر على الشبكة كلها.',
              'سؤال: دور البكتيريا المحللة في النظام البيئي؟',
            ],
            bodyEn: [
              'An ecosystem is living things plus their non-living environment. Producers make food, consumers eat it, decomposers return nutrients to soil.',
            ],
          },
          {
            id: 'm3-sc-l3',
            title: 'Acids and bases',
            titleAr: 'الأحماض والقواعد',
            minutes: 12,
            bodyAr: [
              'الأحماض طعمها حامض وتتفاعل مع الفلزات، والقواعد ملمسها صابوني وتعادل الأحماض.',
              'نقيس الحموضة بـpH: أقل من ٧ حمضي، و٧ متعادل، وأعلى من ٧ قاعدي.',
              'سؤال: ماذا ينتج عن تفاعل حمض مع قاعدة؟',
            ],
            bodyEn: [
              'Acids react with metals; bases feel soapy and neutralise acids. pH below 7 is acidic, 7 neutral, above 7 basic.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
};
