import type { SubjectId, Unit } from './curriculum';

/** Grades 10–12 (secondary). */
export const SECONDARY_CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  s1: {
    arabic: [
      {
        id: 's1-ar-u1',
        title: 'Literature and criticism',
        titleAr: 'الأدب والنقد',
        lessons: [
          {
            id: 's1-ar-l1',
            title: 'Reading a poem',
            titleAr: 'قراءة القصيدة',
            minutes: 15,
            bodyAr: [
              'اقرأ القصيدة ثلاث مرات: مرة للصوت والإيقاع، ومرة للمعنى العام، ومرة للتفاصيل والصور.',
              'حدّد الموضوع، ثم العاطفة المسيطرة، ثم الصور والألفاظ التي أنتجت هذه العاطفة.',
              'سؤال: ما الفرق بين الإيقاع والوزن؟',
            ],
            bodyEn: [
              'Read a poem three times: for sound and rhythm, for the overall meaning, then for images and detail. Name the subject, the dominant feeling, and the words that create it.',
            ],
          },
          {
            id: 's1-ar-l2',
            title: 'Narrative techniques',
            titleAr: 'تقنيات السرد',
            minutes: 15,
            bodyAr: [
              'السرد له راوٍ (ضمير المتكلم أو الغائب)، وزمن (استرجاع أو تتابع)، وشخصيات (نامية أو مسطحة).',
              'اختيار الراوي يحدد ما يعرفه القارئ: الراوي المشارك لا يعرف ما في رأس غيره.',
              'سؤال: لماذا يختار الكاتب راويًا طفلًا؟',
            ],
            bodyEn: [
              'Narrative has a narrator (first or third person), a time order (flashback or linear) and characters (round or flat). The narrator decides what the reader can know.',
            ],
          },
          {
            id: 's1-ar-l3',
            title: 'Writing a literary analysis',
            titleAr: 'كتابة تحليل أدبي',
            minutes: 18,
            bodyAr: [
              'التحليل الأدبي يبدأ بفكرة (أطروحة)، ثم يدعمها بشواهد من النص، ثم يشرح أثر كل شاهد.',
              'لا تسرد الأحداث؛ اشرح كيف صنعها الكاتب وماذا أراد بها.',
              'سؤال: اكتب أطروحة عن فكرة الفقد في نص درسته.',
            ],
            bodyEn: [
              'A literary analysis opens with a thesis, supports it with evidence from the text, and explains what each piece of evidence does.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 's1-ma-u1',
        title: 'Functions and trigonometry',
        titleAr: 'الدوال وحساب المثلثات',
        lessons: [
          {
            id: 's1-ma-l1',
            title: 'Linear functions',
            titleAr: 'الدالة الخطية',
            minutes: 15,
            bodyAr: [
              'الدالة الخطية على شكل ص = م س + ج، حيث م الميل وج الجزء المقطوع من محور الصادات.',
              'الميل = التغير في ص ÷ التغير في س. ميل موجب ← الدالة تزيد، سالب ← تنقص.',
              'سؤال: ما ميل الدالة ص = ٣س − ٤؟',
            ],
            bodyEn: [
              'A linear function is y = mx + c, where m is the slope and c the y-intercept. Positive slope rises, negative falls.',
            ],
          },
          {
            id: 's1-ma-l2',
            title: 'Quadratic functions',
            titleAr: 'الدالة التربيعية',
            minutes: 15,
            bodyAr: [
              'الدالة التربيعية على شكل ص = أ س² + ب س + ج، ورسمها قطع مكافئ. إذا كان أ موجبًا يفتح لأعلى.',
              'رأس القطع عند س = −ب ÷ (٢أ)، وهو أعلى أو أدنى نقطة.',
              'سؤال: أي نقطة تمثل رأس ص = س² − ٤س + ٣؟',
            ],
            bodyEn: [
              'A quadratic is y = ax² + bx + c and graphs as a parabola. The vertex sits at x = −b / 2a.',
            ],
          },
          {
            id: 's1-ma-l3',
            title: 'Sine, cosine and tangent',
            titleAr: 'الجيب وجيب التمام والظل',
            minutes: 15,
            bodyAr: [
              'في المثلث القائم: جا = المقابل ÷ الوتر، جتا = المجاور ÷ الوتر، ظا = المقابل ÷ المجاور.',
              'تُستخدم لحساب أطوال وزوايا لا يمكن قياسها مباشرة، مثل ارتفاع جبل.',
              'سؤال: زاوية ٣٠°، المقابل ٥ — احسب الوتر.',
            ],
            bodyEn: [
              'In a right triangle: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 's1-sc-u1',
        title: 'Physics and chemistry basics',
        titleAr: 'أساسيات الفيزياء والكيمياء',
        lessons: [
          {
            id: 's1-sc-l1',
            title: 'Newton’s laws',
            titleAr: 'قوانين نيوتن',
            minutes: 15,
            bodyAr: [
              'القانون الأول: الجسم الساكن يبقى ساكنًا والمتحرك يبقى متحركًا بسرعة ثابتة ما لم تؤثر عليه قوة. القانون الثاني: ق = ك × ت. الثالث: لكل فعل رد فعل مساوٍ ومعاكس.',
              'الكتلة مقدار المادة، والوزن قوة جذب الأرض لها (و = ك × ٩٫٨).',
              'سؤال: ليه لازم نربط حزام الأمان؟',
            ],
            bodyEn: [
              'First law: motion stays unless a force acts. Second: F = ma. Third: every action has an equal and opposite reaction.',
            ],
          },
          {
            id: 's1-sc-l2',
            title: 'Chemical reactions',
            titleAr: 'التفاعلات الكيميائية',
            minutes: 15,
            bodyAr: [
              'في التفاعل الكيميائي تتحول المواد المتفاعلة إلى نواتج، ويبقى عدد الذرات ثابتًا (قانون بقاء المادة).',
              'المعادلة الموزونة تُظهر ذلك: ٢H₂ + O₂ ← ٢H₂O.',
              'سؤال: ليه لازم نوازن المعادلة؟',
            ],
            bodyEn: [
              'In a reaction, reactants become products while atoms are conserved. Balancing an equation shows that conservation.',
            ],
          },
          {
            id: 's1-sc-l3',
            title: 'The atom',
            titleAr: 'تركيب الذرة',
            minutes: 15,
            bodyAr: [
              'الذرة نواة فيها بروتونات موجبة ونيوترونات متعادلة، وحولها إلكترونات سالبة في مستويات طاقة.',
              'العدد الذري = عدد البروتونات، وهو الذي يحدد العنصر.',
              'سؤال: ما الفرق بين العدد الذري والعدد الكتلي؟',
            ],
            bodyEn: [
              'An atom has a nucleus of protons and neutrons, with electrons in energy levels. The atomic number is the proton count and defines the element.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  s2: {
    arabic: [
      {
        id: 's2-ar-u1',
        title: 'Research and formal writing',
        titleAr: 'البحث والكتابة الرسمية',
        lessons: [
          {
            id: 's2-ar-l1',
            title: 'Building an argument',
            titleAr: 'بناء الحجة',
            minutes: 15,
            bodyAr: [
              'الحجة سلسلة: مقدمة تقول الأطروحة، ثم حجج كل واحدة بدليل، ثم معالجة الاعتراض، ثم خاتمة.',
              'الدليل قد يكون إحصاء أو نصًا أو تجربة، ويجب أن يكون قابلًا للتحقق.',
              'سؤال: ما الفرق بين الرأي والدليل؟',
            ],
            bodyEn: [
              'An argument is a chain: thesis, claims each with evidence, a response to the counter-claim, then a conclusion.',
            ],
          },
          {
            id: 's2-ar-l2',
            title: 'Citing sources',
            titleAr: 'توثيق المصادر',
            minutes: 15,
            bodyAr: [
              'كل معلومة ليست من عندك تحتاج مصدرًا. التوثيق يحمي القارئ من الخطأ ويحميك من السرقة العلمية.',
              'اكتب: اسم المؤلف، عنوان المصدر، سنة النشر، والصفحة إن وُجدت.',
              'سؤال: ليه التوثيق مهم حتى لو أعدت الصياغة بكلماتك؟',
            ],
            bodyEn: [
              'Any fact that is not yours needs a source: author, title, year, page. Citation protects the reader and prevents plagiarism.',
            ],
          },
          {
            id: 's2-ar-l3',
            title: 'Editing your writing',
            titleAr: 'مراجعة الكتابة وتحريرها',
            minutes: 15,
            bodyAr: [
              'المراجعة على ثلاث مراحل: المعنى والتنظيم، ثم الجمل والربط، ثم الإملاء والنحو.',
              'اقرأ بصوت عالٍ: الجملة الطويلة تظهر فورًا.',
              'سؤال: راجع فقرة من كتابتك واختصرها الربع.',
            ],
            bodyEn: [
              'Edit in three passes: meaning and structure, then sentences and linking, then spelling and grammar.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 's2-ma-u1',
        title: 'Calculus and sequences',
        titleAr: 'التفاضل والمتتابعات',
        lessons: [
          {
            id: 's2-ma-l1',
            title: 'Limits',
            titleAr: 'النهايات',
            minutes: 15,
            bodyAr: [
              'النهاية تصف سلوك الدالة عند اقتراب س من قيمة معينة، لا عند الوصول إليها.',
              'مثال: نهاية (س² − ١)/(س − ١) عند س ← ١ = ٢ بعد التحليل والاختصار.',
              'سؤال: لماذا لا نعوّض مباشرة في الحالة ٠/٠؟',
            ],
            bodyEn: [
              'A limit describes the behaviour of a function as x approaches a value, not at it. Factor and cancel to resolve 0/0 forms.',
            ],
          },
          {
            id: 's2-ma-l2',
            title: 'The derivative',
            titleAr: 'المشتقة',
            minutes: 15,
            bodyAr: [
              'المشتقة معدل التغير اللحظي، وهندسيًا ميل المماس للمنحنى عند نقطة.',
              'قاعدة القوة: مشتقة سⁿ = ن س^(ن−١). مشتقة ٣س² = ٦س.',
              'سؤال: ما مشتقة س³ + ٢س؟',
            ],
            bodyEn: [
              'The derivative is the instantaneous rate of change and the slope of the tangent. Power rule: d/dx xⁿ = n xⁿ⁻¹.',
            ],
          },
          {
            id: 's2-ma-l3',
            title: 'Arithmetic and geometric sequences',
            titleAr: 'المتتابعات الحسابية والهندسية',
            minutes: 15,
            bodyAr: [
              'الحسابية: فرق ثابت بين الحدود (٢، ٥، ٨…). الهندسية: نسبة ثابتة (٢، ٦، ١٨…).',
              'الحد النوني في الحسابية = أ + (ن − ١) د.',
              'سؤال: ما الحد العاشر في ٣، ٧، ١١…؟',
            ],
            bodyEn: [
              'Arithmetic sequences add a constant difference; geometric sequences multiply by a constant ratio. The nth term of an arithmetic sequence is a + (n − 1)d.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 's2-sc-u1',
        title: 'Biology and electricity',
        titleAr: 'الأحياء والكهرباء',
        lessons: [
          {
            id: 's2-sc-l1',
            title: 'Photosynthesis and respiration',
            titleAr: 'البناء الضوئي والتنفس',
            minutes: 15,
            bodyAr: [
              'البناء الضوئي: ثاني أكسيد الكربون + ماء + ضوء ← جلوكوز + أكسجين، ويحدث في البلاستيدات.',
              'التنفس الخلوي عكسه تقريبًا: جلوكوز + أكسجين ← طاقة + ثاني أكسيد كربون + ماء.',
              'سؤال: ليه النبات يحتاج الأكسجين أيضًا؟',
            ],
            bodyEn: [
              'Photosynthesis stores energy (CO₂ + water + light → glucose + oxygen); respiration releases it in the opposite direction.',
            ],
          },
          {
            id: 's2-sc-l2',
            title: 'Electric current and Ohm’s law',
            titleAr: 'التيار الكهربي وقانون أوم',
            minutes: 15,
            bodyAr: [
              'التيار هو معدل مرور الشحنة، ويقاس بالأمبير. الجهد يقاس بالفولت، والمقاومة بالأوم.',
              'قانون أوم: ج = ت × م. لو زادت المقاومة وثبت الجهد قل التيار.',
              'سؤال: جهد ١٢ فولت ومقاومة ٤ أوم — كم التيار؟',
            ],
            bodyEn: [
              'Current is charge per second (amperes), voltage in volts, resistance in ohms. Ohm’s law: V = IR.',
            ],
          },
          {
            id: 's2-sc-l3',
            title: 'The nervous system',
            titleAr: 'الجهاز العصبي',
            minutes: 15,
            bodyAr: [
              'الجهاز العصبي يتكون من المخ والحبل الشوكي والأعصاب. الخلية العصبية تنقل السيال الكهروكيميائي.',
              'الفعل المنعكس يمر بالحبل الشوكي قبل وصول الإحساس للمخ، لذلك يكون أسرع.',
              'سؤال: ليه نبعد يدنا عن الشيء الساخن قبل أن نحس بالألم؟',
            ],
            bodyEn: [
              'The nervous system runs on neurons carrying electrochemical signals; a reflex arcs through the spinal cord before the brain registers it.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
  s3: {
    arabic: [
      {
        id: 's3-ar-u1',
        title: 'Final exam mastery',
        titleAr: 'إتقان الامتحان النهائي',
        lessons: [
          {
            id: 's3-ar-l1',
            title: 'Reading comprehension strategy',
            titleAr: 'استراتيجية فهم المقروء',
            minutes: 15,
            bodyAr: [
              'اقرأ الأسئلة أولًا، ثم النص بحثًا عن مواضع الإجابة، ثم أعد القراءة الكاملة للتأكد.',
              'انتبه لأدوات النفي والاستثناء، فهي أكثر ما يوقع الطلاب في الخطأ.',
              'سؤال: كيف تتعامل مع سؤال «ما الفكرة الرئيسية»؟',
            ],
            bodyEn: [
              'Read the questions first, then scan for the answers, then read the whole text to confirm. Watch negatives and exceptions.',
            ],
          },
          {
            id: 's3-ar-l2',
            title: 'Grammar under time pressure',
            titleAr: 'النحو تحت ضغط الوقت',
            minutes: 15,
            bodyAr: [
              'ابدأ بالقواعد السريعة: المبتدأ والخبر، الفاعل والمفعول، كان وإنّ. ثم انتقل للأسئلة الأطول.',
              'لو ترددت، استبعد الخيارين المستحيلين ثم اختر الأقرب للقاعدة.',
              'سؤال: أعرب «إنّ العلمَ نورٌ».',
            ],
            bodyEn: [
              'Start with the fast rules (subject/predicate, كان and إنّ), then move to longer questions; eliminate impossible options first.',
            ],
          },
          {
            id: 's3-ar-l3',
            title: 'Timed essay practice',
            titleAr: 'تدريب على مقال بوقت محدد',
            minutes: 18,
            bodyAr: [
              'خصص ٥ دقائق للتخطيط، ٢٠ للكتابة، ٥ للمراجعة.',
              'خطّط في نقاط قصيرة، ثم اكتب فقرة لكل نقطة بمقدمة وخاتمة واضحة.',
              'سؤال: خطط لموضوع «العمل التطوعي» في ٥ دقائق.',
            ],
            bodyEn: [
              'Budget 5 minutes planning, 20 writing, 5 reviewing. Plan in short points, then write one paragraph per point.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 's3-ma-u1',
        title: 'Calculus applications',
        titleAr: 'تطبيقات التفاضل والتكامل',
        lessons: [
          {
            id: 's3-ma-l1',
            title: 'Maxima and minima',
            titleAr: 'القيم العظمى والصغرى',
            minutes: 15,
            bodyAr: [
              'نجد المشتقة ونساويها بالصفر لإيجاد النقاط الحرجة، ثم نختبر الإشارة حولها.',
              'المشتقة الثانية تحدد نوع النقطة: موجبة ← قيمة صغرى، سالبة ← عظمى.',
              'سؤال: أوجد القيمة الصغرى لـ ص = س² − ٦س + ٥.',
            ],
            bodyEn: [
              'Set the first derivative to zero for critical points; the second derivative tells a minimum (positive) from a maximum (negative).',
            ],
          },
          {
            id: 's3-ma-l2',
            title: 'Integration basics',
            titleAr: 'أساسيات التكامل',
            minutes: 15,
            bodyAr: [
              'التكامل عكس التفاضل: تكامل سⁿ = س^(ن+١) ÷ (ن+١) + ث.',
              'التكامل المحدود يحسب المساحة تحت المنحنى بين حدين.',
              'سؤال: احسب تكامل ٣س².',
            ],
            bodyEn: [
              'Integration reverses differentiation: ∫xⁿ dx = xⁿ⁺¹/(n+1) + c. A definite integral gives the area under the curve.',
            ],
          },
          {
            id: 's3-ma-l3',
            title: 'Vectors',
            titleAr: 'المتجهات',
            minutes: 15,
            bodyAr: [
              'المتجه له مقدار واتجاه، ويُمثل بسهم. نجمع المتجهات بجمع المركبات.',
              'الطول = الجذر التربيعي لمجموع مربعي المركبتين.',
              'سؤال: طول المتجه (٣، ٤)؟',
            ],
            bodyEn: [
              'A vector has magnitude and direction; add them component by component. Length = √(x² + y²).',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 's3-sc-u1',
        title: 'Modern science',
        titleAr: 'العلوم الحديثة',
        lessons: [
          {
            id: 's3-sc-l1',
            title: 'Electromagnetic waves',
            titleAr: 'الأمواج الكهرومغناطيسية',
            minutes: 15,
            bodyAr: [
              'الضوء موجة كهرومغناطيسية تنتقل في الفراغ بسرعة ٣ × ١٠⁸ م/ث، ولا تحتاج وسطًا.',
              'الطيف يشمل الراديوية والميكروويف والأشعة تحت الحمراء والمرئي وفوق البنفسجية والسينة.',
              'سؤال: لماذا الأشعة السينية خطيرة؟',
            ],
            bodyEn: [
              'Light is an electromagnetic wave travelling at 3 × 10⁸ m/s through vacuum; the spectrum runs from radio to X-rays.',
            ],
          },
          {
            id: 's3-sc-l2',
            title: 'DNA and protein synthesis',
            titleAr: 'الحمض النووي وتصنيع البروتين',
            minutes: 15,
            bodyAr: [
              'DNA يحمل الشفرة الوراثية في ترتيب قواعده (A، T، G، C). النسخ ينقل الشفرة إلى RNA، والترجمة تحولها إلى سلسلة أحماض أمينية.',
              'تغيّر قاعدة واحدة قد يغيّر البروتين كله.',
              'سؤال: ما الفرق بين النسخ والترجمة؟',
            ],
            bodyEn: [
              'DNA stores the code in its base order; transcription copies it to RNA and translation builds the amino acid chain.',
            ],
          },
          {
            id: 's3-sc-l3',
            title: 'Radioactivity',
            titleAr: 'النشاط الإشعاعي',
            minutes: 15,
            bodyAr: [
              'بعض الأنوية غير مستقرة فتُصدر إشعاعًا: ألفا أو بيتا أو جاما. النشاط يقاس بعمر النصف.',
              'عمر النصف هو الزمن الذي تفقد فيه المادة نصف ذراتها المشعة.',
              'سؤال: مادة عمر نصفها ٥ سنوات — كم يبقى بعد ١٠ سنوات؟',
            ],
            bodyEn: [
              'Unstable nuclei emit alpha, beta or gamma radiation; half-life is the time to lose half the radioactive atoms.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
};
