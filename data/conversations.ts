import type { ConversationScenario } from '@/lib/types';

/**
 * Conversation Practice — branching, predefined scenarios. No AI.
 * Each learner choice has a quality rating and coaching feedback.
 */
export const conversationScenarios: ConversationScenario[] = [
  {
    id: 'conv-intro',
    slug: 'introducing-yourself',
    title: 'Introducing Yourself',
    titleAr: 'التعريف بنفسك',
    level: 'a1',
    setting: 'First day at an English class',
    settingAr: 'أول يوم في فصل إنجليزي',
    goal: 'Introduce yourself confidently and ask two questions.',
    goalAr: 'قدّم نفسك بثقة واسأل سؤالين.',
    roles: [
      { role: 'Teacher', roleAr: 'المدرّس' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'My name is…', ar: 'اسمي…' },
      { en: 'I am from…', ar: 'أنا من…' },
      { en: 'I work as…', ar: 'بشتغل…' },
      { en: 'Nice to meet you', ar: 'تشرفنا' },
    ],
    tips: [
      { en: 'Say your name, where you are from and one interest.', ar: 'قول اسمك ومنين وإهتمامك.' },
      { en: 'Use “Nice to meet you” to close politely.', ar: 'استخدم Nice to meet you للختام بلطف.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Teacher',
        line: 'Good morning! Welcome to the class. Could you introduce yourself?',
        lineAr: 'صباح الخير! أهلًا بيك في الفصل. تقدر تعرفنا بنفسك؟',
        choices: [
          { text: 'Good morning! My name is Sara. I am from Alexandria.', textAr: 'صباح الخير! اسمي سارة. أنا من إسكندرية.', next: 't2', quality: 'great', feedback: 'Clear and complete: greeting, name and place.', feedbackAr: 'واضح وكامل: تحية واسم ومكان.' },
          { text: 'Sara.', textAr: 'سارة.', next: 't2', quality: 'poor', feedback: 'Too short. Add a greeting and one sentence about yourself.', feedbackAr: 'قصير جدًا. ضيف تحية وجملة عن نفسك.' },
          { text: 'I am fine thank you and you?', textAr: 'أنا كويس شكرًا وإنت؟', next: 't2', quality: 'ok', feedback: 'That answers “How are you?”, not “introduce yourself”.', feedbackAr: 'ده رد على How are you، مش تعريف بالنفس.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Teacher',
        line: 'Nice to meet you, Sara. What do you do?',
        lineAr: 'تشرفنا يا سارة. بتشتغل إيه؟',
        choices: [
          { text: 'I am a student. I study engineering.', textAr: 'أنا طالبة. بدرس هندسة.', next: 't3', quality: 'great', feedback: 'Perfect: role plus subject.', feedbackAr: 'ممتاز: الدور + التخصص.' },
          { text: 'I work engineer.', textAr: 'أنا بشتغل مهندس.', next: 't3', quality: 'ok', feedback: 'Understandable, but say “I work as an engineer”.', feedbackAr: 'مفهوم لكن الأصح I work as an engineer.' },
          { text: 'Yes.', textAr: 'أيوة.', next: 't3', quality: 'poor', feedback: 'A one-word answer stops the conversation.', feedbackAr: 'إجابة بكلمة واحدة بتوقف المحادثة.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Teacher',
        line: 'Great! Do you have any questions for me?',
        lineAr: 'ممتاز! عندك أسئلة ليا؟',
        choices: [
          { text: 'Yes — how long is each lesson?', textAr: 'أيوة — كل حصة قد إيه؟', next: 't4', quality: 'great', feedback: 'Excellent: a clear, relevant question.', feedbackAr: 'ممتاز: سؤال واضح ومناسب.' },
          { text: 'No, I don’t.', textAr: 'لا، ماعنديش.', next: 't4', quality: 'ok', feedback: 'Polite, but asking a question shows interest.', feedbackAr: 'مؤدب، لكن السؤال بيوريهم اهتمامك.' },
        ],
      },
      {
        id: 't4',
        speaker: 'Teacher',
        line: 'Each lesson is sixty minutes. Welcome again, Sara!',
        lineAr: 'كل حصة ستين دقيقة. أهلًا بيك تاني يا سارة!',
        choices: [
          { text: 'Thank you! Nice to meet you.', textAr: 'شكرًا! تشرفنا.', next: 'end', quality: 'great', feedback: 'Polite and natural closing.', feedbackAr: 'خاتمة مؤدبة وطبيعية.' },
          { text: 'Okay bye.', textAr: 'أوكي باي.', next: 'end', quality: 'ok', feedback: 'Acceptable, but “thank you” sounds warmer.', feedbackAr: 'مقبول، لكن thank you أجمل.' },
        ],
      },
    ],
  },
  {
    id: 'conv-restaurant',
    slug: 'at-a-restaurant',
    title: 'At a Restaurant',
    titleAr: 'في مطعم',
    level: 'a2',
    setting: 'A family restaurant in the evening',
    settingAr: 'مطعم عائلي بالليل',
    goal: 'Order a meal, ask about ingredients and pay.',
    goalAr: 'اطلب وجبة واسأل عن المكونات وادفع.',
    roles: [
      { role: 'Waiter', roleAr: 'الويتر' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I would like…', ar: 'أنا عايز…' },
      { en: 'Does it contain…?', ar: 'فيه…؟' },
      { en: 'The bill, please.', ar: 'الفاتورة لو سمحت.' },
      { en: 'rare / well-done', ar: 'نصف استواء / مستوي تمامًا' },
    ],
    tips: [
      { en: '“I would like” is more polite than “I want”.', ar: 'I would like أأدب من I want.' },
      { en: 'Ask about allergies before ordering.', ar: 'اسأل عن مسببات الحساسية قبل الطلب.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Waiter',
        line: 'Good evening! A table for two?',
        lineAr: 'مساء الخير! ترابيزة لاتنين؟',
        choices: [
          { text: 'Yes, please. By the window, if possible.', textAr: 'أيوة لو سمحت. جنب الشباك لو ممكن.', next: 't2', quality: 'great', feedback: 'Polite and specific.', feedbackAr: 'مؤدب ومحدد.' },
          { text: 'Two.', textAr: 'اتنين.', next: 't2', quality: 'ok', feedback: 'Understood, but add “please” for politeness.', feedbackAr: 'مفهوم لكن ضيف please.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Waiter',
        line: 'Here is the menu. Are you ready to order?',
        lineAr: 'اتفضل المنيو. جاهزين تطلبوا؟',
        choices: [
          { text: 'Yes. I would like the grilled chicken, please. Does it contain nuts?', textAr: 'أيوة. عايز الفراخ المشوية لو سمحت. فيها مكسرات؟', next: 't3', quality: 'great', feedback: 'Order plus allergy question — excellent.', feedbackAr: 'طلب + سؤال حساسية — ممتاز.' },
          { text: 'Chicken.', textAr: 'فراخ.', next: 't3', quality: 'poor', feedback: 'Too direct. Use a full sentence with please.', feedbackAr: 'مباشر جدًا. استخدم جملة كاملة مع please.' },
          { text: 'I want chicken and I don’t like nuts.', textAr: 'عايز فراخ ومابحبش المكسرات.', next: 't3', quality: 'ok', feedback: 'Correct meaning, but “I would like” is more polite.', feedbackAr: 'المعنى صح، لكن I would like أأدب.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Waiter',
        line: 'No nuts, I can confirm. Would you like anything to drink?',
        lineAr: 'مفيش مكسرات، مؤكد. تحب تشرب حاجة؟',
        choices: [
          { text: 'Just water, please. And could we have the bill together?', textAr: 'مية بس لو سمحت. وممكن الفاتورة مع بعض؟', next: 'end', quality: 'great', feedback: 'Clear, polite and efficient.', feedbackAr: 'واضح ومؤدب وفعّال.' },
          { text: 'No.', textAr: 'لا.', next: 'end', quality: 'ok', feedback: '“No, thank you” is warmer.', feedbackAr: 'No, thank you أجمل.' },
        ],
      },
    ],
  },
  {
    id: 'conv-hotel',
    slug: 'at-a-hotel',
    title: 'Hotel Check-in',
    titleAr: 'تسجيل الوصول في فندق',
    level: 'a2',
    setting: 'A hotel reception at 3 p.m.',
    settingAr: 'استقبال فندق الساعة ٣ العصر',
    goal: 'Check in, confirm your reservation and ask about breakfast.',
    goalAr: 'تسجل الوصول وتأكد الحجز وتسأل عن الفطار.',
    roles: [
      { role: 'Receptionist', roleAr: 'موظف الاستقبال' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I have a reservation under…', ar: 'عندي حجز باسم…' },
      { en: 'Is breakfast included?', ar: 'الفطار مشمول؟' },
      { en: 'What time is check-out?', ar: 'ميعاد الخروج امتى؟' },
    ],
    tips: [
      { en: 'Say the name on the reservation clearly.', ar: 'قول اسم الحجز بوضوح.' },
      { en: 'Confirm breakfast and check-out time.', ar: 'أكد الفطار وميعاد الخروج.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Receptionist',
        line: 'Welcome to the Nile Hotel. Do you have a reservation?',
        lineAr: 'أهلًا بيك في فندق النيل. عندك حجز؟',
        choices: [
          { text: 'Yes, I have a reservation under Sarah Ali, for two nights.', textAr: 'أيوة، عندي حجز باسم سارة علي لليلتين.', next: 't2', quality: 'great', feedback: 'Complete and easy to check.', feedbackAr: 'كامل وسهل التحقق.' },
          { text: 'Yes, I booked.', textAr: 'أيوة أنا حجزت.', next: 't2', quality: 'ok', feedback: 'Add the name and duration.', feedbackAr: 'ضيف الاسم والمدة.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Receptionist',
        line: 'Thank you. Could I see your passport?',
        lineAr: 'شكرًا. ممكن أشوف جواز السفر؟',
        choices: [
          { text: 'Certainly. Here you are.', textAr: 'أكيد. اتفضل.', next: 't3', quality: 'great', feedback: 'Polite and natural.', feedbackAr: 'مؤدب وطبيعي.' },
          { text: 'Why?', textAr: 'ليه؟', next: 't3', quality: 'poor', feedback: 'This sounds suspicious. Hotels normally check ID.', feedbackAr: 'الرد ده يبان مستغرب. الفنادق عادة بتطلب هوية.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Receptionist',
        line: 'Your room is 402 on the fourth floor. Is there anything else?',
        lineAr: 'أوضتك ٤٠٢ في الدور الرابع. فيه حاجة تانية؟',
        choices: [
          { text: 'Yes — is breakfast included, and what time is check-out?', textAr: 'أيوة — الفطار مشمول؟ وميعاد الخروج امتى؟', next: 'end', quality: 'great', feedback: 'Two useful questions in one turn.', feedbackAr: 'سؤالين مفيدين في دور واحد.' },
          { text: 'No, thanks.', textAr: 'لا شكرًا.', next: 'end', quality: 'ok', feedback: 'Correct, but you miss useful information.', feedbackAr: 'صح لكن هتخسر معلومات مفيدة.' },
        ],
      },
    ],
  },
  {
    id: 'conv-airport',
    slug: 'at-the-airport',
    title: 'At the Airport',
    titleAr: 'في المطار',
    level: 'b1',
    setting: 'Baggage drop at Cairo International Airport',
    settingAr: 'تسليم الشنط في مطار القاهرة الدولي',
    goal: 'Check in, ask about baggage allowance and handle a problem.',
    goalAr: 'تعمل check-in وتسأل عن وزن الأمتعة وتتعامل مع مشكلة.',
    roles: [
      { role: 'Agent', roleAr: 'موظف الشركة' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'baggage allowance', ar: 'وزن الأمتعة المسموح' },
      { en: 'hand luggage', ar: 'شنطة اليد' },
      { en: 'aisle / window seat', ar: 'كرسي ممر / شباك' },
      { en: 'boarding pass', ar: 'بطاقة الصعود' },
    ],
    tips: [
      { en: 'State your destination and flight number.', ar: 'قول الوجهة ورقم الرحلة.' },
      { en: 'If there is a problem, stay polite and ask for options.', ar: 'لو فيه مشكلة خليك مؤدب واسأل عن الحلول.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Agent',
        line: 'Good morning. Where are you flying today?',
        lineAr: 'صباح الخير. مسافر فين النهاردة؟',
        choices: [
          { text: 'I am flying to Rome on flight MS 405.', textAr: 'بسافر روما على رحلة MS 405.', next: 't2', quality: 'great', feedback: 'Destination plus flight number.', feedbackAr: 'الوجهة + رقم الرحلة.' },
          { text: 'Rome.', textAr: 'روما.', next: 't2', quality: 'ok', feedback: 'Correct but minimal; add the flight number.', feedbackAr: 'صح لكن مختصر؛ ضيف رقم الرحلة.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Agent',
        line: 'Your bag is 27 kg. The allowance is 23 kg.',
        lineAr: 'شنطتك ٢٧ كيلو. المسموح ٢٣ كيلو.',
        choices: [
          { text: 'I see. Could you tell me the options? Can I move some items to my hand luggage?', textAr: 'فهمت. ممكن تقولي الخيارات؟ أقدر أنقل حاجات لشنطة اليد؟', next: 't3', quality: 'great', feedback: 'Polite problem-solving.', feedbackAr: 'حل مشكلة بأدب.' },
          { text: 'That’s not my problem.', textAr: 'دي مش مشكلتي.', next: 't3', quality: 'poor', feedback: 'Unhelpful and rude. Ask for options instead.', feedbackAr: 'غير مفيد وغير مؤدب. اسأل عن الخيارات.' },
          { text: 'Okay, I will pay.', textAr: 'أوكي هدفع.', next: 't3', quality: 'ok', feedback: 'Works, but you may not need to pay.', feedbackAr: 'بيمشي لكن ممكن مش محتاج تدفع.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Agent',
        line: 'Yes, you can take five kilos in hand luggage. Anything else?',
        lineAr: 'أيوة، تقدر تاخد خمس كيلو في شنطة اليد. حاجة تانية؟',
        choices: [
          { text: 'Could I have a window seat, please?', textAr: 'ممكن كرسي جنب الشباك لو سمحت؟', next: 'end', quality: 'great', feedback: 'A polite, natural request.', feedbackAr: 'طلب مؤدب وطبيعي.' },
          { text: 'Give me a window seat.', textAr: 'اديني كرسي شباك.', next: 'end', quality: 'poor', feedback: 'Too direct. Use “Could I have…?”', feedbackAr: 'مباشر جدًا. استخدم Could I have…' },
        ],
      },
    ],
  },
  {
    id: 'conv-job-interview',
    slug: 'job-interview',
    title: 'Job Interview',
    titleAr: 'مقابلة عمل',
    level: 'b1',
    setting: 'An interview for a marketing assistant role',
    settingAr: 'مقابلة لوظيفة مساعد تسويق',
    goal: 'Present your experience, handle a weakness question and ask a good question.',
    goalAr: 'اعرض خبرتك وتتعامل مع سؤال نقاط الضعف واسأل سؤالًا جيدًا.',
    roles: [
      { role: 'Interviewer', roleAr: 'المحاوِر' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I have experience in…', ar: 'عندي خبرة في…' },
      { en: 'My main strength is…', ar: 'أقوى نقطة عندي هي…' },
      { en: 'I am working on…', ar: 'أنا بشتغل على تحسين…' },
      { en: 'Could you tell me more about…?', ar: 'ممكن تحك لي أكتر عن…؟' },
    ],
    tips: [
      { en: 'Use the STAR method: Situation, Task, Action, Result.', ar: 'استخدم طريقة STAR: موقف، مهمة، تصرف، نتيجة.' },
      { en: 'For weaknesses, name a real one and the action you take.', ar: 'لنقاط الضعف، اذكر حاجة حقيقية والخطوات اللي بتعملها.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Interviewer',
        line: 'Tell me about your experience.',
        lineAr: 'احكيلي عن خبرتك.',
        choices: [
          { text: 'I worked for six months as a sales assistant, where I handled 40 customers a day and managed the store’s social media.', textAr: 'اشتغلت ست شهور مساعد مبيعات، خدمت ٤٠ عميل يوميًا وأدرت سوشيال ميديا المحل.', next: 't2', quality: 'great', feedback: 'Specific role, duration and achievements.', feedbackAr: 'دور محدد ومدة وإنجازات.' },
          { text: 'I have a lot of experience.', textAr: 'عندي خبرة كبيرة.', next: 't2', quality: 'poor', feedback: 'Too vague. Interviewers need specifics.', feedbackAr: 'غامض. المحاوِر محتاج تفاصيل.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Interviewer',
        line: 'What is your biggest weakness?',
        lineAr: 'أكبر نقطة ضعف عندك إيه؟',
        choices: [
          { text: 'I used to find public speaking difficult, so I joined a weekly speaking club and now I present regularly.', textAr: 'كنت بلاقي صعوبة في الكلام قدام الناس، فالتحقت بنادي محادثة أسبوعي وبقيت أقدم عروض.', next: 't3', quality: 'great', feedback: 'Honest plus action and progress.', feedbackAr: 'صادق + خطوة + تقدم.' },
          { text: 'I have no weaknesses.', textAr: 'ماعنديش نقاط ضعف.', next: 't3', quality: 'poor', feedback: 'This answer sounds unrealistic.', feedbackAr: 'الإجابة دي غير واقعية.' },
          { text: 'I am too hard-working.', textAr: 'أنا بجتهد زيادة.', next: 't3', quality: 'ok', feedback: 'A hidden compliment; interviewers hear it often.', feedbackAr: 'مجاملة مخفية والمحاوِرين بيسمعوها كتير.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Interviewer',
        line: 'Do you have any questions for us?',
        lineAr: 'عندك أسئلة لينا؟',
        choices: [
          { text: 'Yes — what does success look like in this role after six months?', textAr: 'أيوة — نجاح الدور ده هيبان إزاي بعد ست شهور؟', next: 'end', quality: 'great', feedback: 'A strong, role-focused question.', feedbackAr: 'سؤال قوي ومركز على الدور.' },
          { text: 'No, everything is clear.', textAr: 'لا، كل حاجة واضحة.', next: 'end', quality: 'ok', feedback: 'Acceptable, but a question demonstrates interest.', feedbackAr: 'مقبول لكن السؤال بيوضح اهتمامك.' },
        ],
      },
    ],
  },
  {
    id: 'conv-university',
    slug: 'at-university',
    title: 'At University',
    titleAr: 'في الجامعة',
    level: 'b1',
    setting: 'Office hours with a professor',
    settingAr: 'ساعة مكتب مع أستاذ جامعة',
    goal: 'Ask for an extension and clarify an assignment.',
    goalAr: 'تطلب تمديد موعد وتوضح واجب.',
    roles: [
      { role: 'Professor', roleAr: 'الأستاذ' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I was wondering if…', ar: 'كنت بتساءل لو…' },
      { en: 'Could you clarify…?', ar: 'ممكن توضّح…؟' },
      { en: 'I understand your point', ar: 'فاهم وجهة نظرك' },
    ],
    tips: [
      { en: 'Give a reason, then a specific request.', ar: 'قول السبب وبعدين الطلب المحدد.' },
      { en: 'Offer a plan, not just a problem.', ar: 'قدّم خطة مش مجرد مشكلة.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Professor',
        line: 'Come in. How can I help?',
        lineAr: 'اتفضل. أقدر أساعدك إزاي؟',
        choices: [
          { text: 'Thank you. I was wondering if I could ask about the research assignment.', textAr: 'شكرًا. كنت بتساءل لو أقدر أسأل عن واجب البحث.', next: 't2', quality: 'great', feedback: 'Polite and clear purpose.', feedbackAr: 'مؤدب والغرض واضح.' },
          { text: 'I need more time.', textAr: 'محتاج وقت أكتر.', next: 't2', quality: 'poor', feedback: 'Too abrupt and unclear.', feedbackAr: 'مفاجئ وغير واضح.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Professor',
        line: 'Of course. What is your question?',
        lineAr: 'طبعًا. سؤالك إيه؟',
        choices: [
          { text: 'I have been unwell this week. Could I submit by Sunday instead of Friday? I already have an outline ready.', textAr: 'كنت مريض الأسبوع ده. أقدر أسلم الأحد بدل الجمعة؟ عندي مخطط جاهز.', next: 't3', quality: 'great', feedback: 'Reason + request + evidence of progress.', feedbackAr: 'سبب + طلب + دليل تقدم.' },
          { text: 'The deadline is too hard.', textAr: 'الموعد صعب جدًا.', next: 't3', quality: 'ok', feedback: 'State the reason and propose a new date.', feedbackAr: 'اذكر السبب واقترح تاريخ جديد.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Professor',
        line: 'Sunday is acceptable. Are you clear about the structure?',
        lineAr: 'الأحد مقبول. تركيب البحث واضح؟',
        choices: [
          { text: 'Mostly. Could you clarify whether we need a literature review section?', textAr: 'تقريبًا. ممكن توضح لو محتاجين قسم مراجعة أدبيات؟', next: 'end', quality: 'great', feedback: 'Precise academic question.', feedbackAr: 'سؤال أكاديمي دقيق.' },
          { text: 'Yes, totally.', textAr: 'أيوة تمامًا.', next: 'end', quality: 'ok', feedback: 'You may leave without useful clarification.', feedbackAr: 'ممكن تخرج من غير توضيح مفيد.' },
        ],
      },
    ],
  },
  {
    id: 'conv-shopping',
    slug: 'shopping',
    title: 'Shopping for Clothes',
    titleAr: 'شراء ملابس',
    level: 'a2',
    setting: 'A clothes shop',
    settingAr: 'محل ملابس',
    goal: 'Ask for a size, try something on, and ask about the return policy.',
    goalAr: 'تسأل عن مقاس وتجرب وتستفسر عن سياسة الاسترجاع.',
    roles: [
      { role: 'Assistant', roleAr: 'البيّاع' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'Do you have this in a medium?', ar: 'عندكم ده مقاس ميديم؟' },
      { en: 'Can I try it on?', ar: 'ممكن أجربه؟' },
      { en: 'What is your return policy?', ar: 'سياسة الإرجاع إيه؟' },
    ],
    tips: [
      { en: 'Use “Could I…?” and “Do you have…?” for polite requests.', ar: 'استخدم Could I / Do you have للطلبات المؤدبة.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Assistant',
        line: 'Hello! Can I help you find anything?',
        lineAr: 'أهلًا! أقدر أساعدك تلاقي حاجة؟',
        choices: [
          { text: 'Yes, please. Could I see that blue jacket in a medium?', textAr: 'أيوة لو سمحت. ممكن أشوف الجاكيت الأزرق ده مقاس ميديم؟', next: 't2', quality: 'great', feedback: 'Specific and polite.', feedbackAr: 'محدد ومؤدب.' },
          { text: 'No.', textAr: 'لا.', next: 't2', quality: 'ok', feedback: 'Polite would be “No, thank you”.', feedbackAr: 'الأدب No, thank you.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Assistant',
        line: 'Here you are. The fitting room is on the left.',
        lineAr: 'اتفضل. غرفة القياس على الشمال.',
        choices: [
          { text: 'Thank you. If it doesn’t fit, can I exchange it?', textAr: 'شكرًا. لو مش على مقاسي أقدر أبدله؟', next: 't3', quality: 'great', feedback: 'Smart question before buying.', feedbackAr: 'سؤال ذكي قبل الشراء.' },
          { text: 'Okay.', textAr: 'أوكي.', next: 't3', quality: 'ok', feedback: 'Fine, but you missed a useful question.', feedbackAr: 'تمام لكن فاتك سؤال مفيد.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Assistant',
        line: 'Yes, within fourteen days with the receipt. Is the size okay?',
        lineAr: 'أيوة خلال ١٤ يوم بالإيصال. المقاس تمام؟',
        choices: [
          { text: 'It fits well. I will take it, and I would like a receipt, please.', textAr: 'المقاس حلو. هاخده، وعايز إيصال لو سمحت.', next: 'end', quality: 'great', feedback: 'Complete purchase with a receipt.', feedbackAr: 'شراء كامل مع إيصال.' },
          { text: 'I will take it.', textAr: 'هاخده.', next: 'end', quality: 'ok', feedback: 'Always ask for a receipt.', feedbackAr: 'اطلب الإيصال دايمًا.' },
        ],
      },
    ],
  },
  {
    id: 'conv-customer-service',
    slug: 'customer-service',
    title: 'Customer Service',
    titleAr: 'خدمة العملاء',
    level: 'b1',
    setting: 'A phone call about a late order',
    settingAr: 'مكالمة عن أوردر متأخر',
    goal: 'Explain a problem calmly and negotiate a solution.',
    goalAr: 'اشرح المشكلة بهدوء وتفاوض على حل.',
    roles: [
      { role: 'Agent', roleAr: 'موظف الدعم' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I would like to report a problem', ar: 'عايز أبلّغ عن مشكلة' },
      { en: 'Could you check…?', ar: 'ممكن تتأكد من…؟' },
      { en: 'I am not satisfied with…', ar: 'أنا مش راضي عن…' },
    ],
    tips: [
      { en: 'Describe the problem, then state what you want.', ar: 'اوصف المشكلة وبعدين قول عايز إيه.' },
      { en: 'Stay calm — clear facts solve problems faster.', ar: 'خليك هادي — الحقائق الواضحة بتحل أسرع.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Agent',
        line: 'Good morning. How can I help you today?',
        lineAr: 'صباح الخير. أقدر أساعدك إزاي النهاردة؟',
        choices: [
          { text: 'Hello. I would like to report a problem with order NS-88214. It is ten days late.', textAr: 'أهلًا. عايز أبلّغ عن مشكلة في الأوردر NS-88214. متأخر عشرة أيام.', next: 't2', quality: 'great', feedback: 'Order number, problem and duration.', feedbackAr: 'رقم الأوردر + المشكلة + المدة.' },
          { text: 'My order is late and this is terrible service.', textAr: 'أوردر متأخر والخدمة سيئة جدًا.', next: 't2', quality: 'poor', feedback: 'Complaint without facts slows resolution.', feedbackAr: 'شكوى بدون حقائق بتأخر الحل.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Agent',
        line: 'I am sorry about that. The item is out of stock. We can refund you or wait two weeks.',
        lineAr: 'آسف على ده. المنتج مش متوفر. نقدر نرجّعلك الفلوس أو تستنى أسبوعين.',
        choices: [
          { text: 'I understand. I need the item for a trip next week, so could you refund me and suggest an alternative in stock?', textAr: 'فهمت. محتاج المنتج لرحلة الأسبوع الجاي، فممكن ترجعوا الفلوس وتقترحوا بديل متوفر؟', next: 'end', quality: 'great', feedback: 'Clear need, flexible solution.', feedbackAr: 'حاجة واضحة وحل مرن.' },
          { text: 'No, just fix it.', textAr: 'لا، بس صلحوها.', next: 'end', quality: 'poor', feedback: 'The agent needs a specific preference.', feedbackAr: 'الموظف محتاج تفضيل واضح.' },
          { text: 'I will wait.', textAr: 'هستنى.', next: 'end', quality: 'ok', feedback: 'Acceptable, but check the trip timeline.', feedbackAr: 'مقبول لكن راجع موعد الرحلة.' },
        ],
      },
    ],
  },
  {
    id: 'conv-business-meeting',
    slug: 'business-meeting',
    title: 'Business Meeting',
    titleAr: 'اجتماع عمل',
    level: 'b2',
    setting: 'A weekly project meeting',
    settingAr: 'اجتماع مشروع أسبوعي',
    goal: 'Update the team, disagree politely and agree on next steps.',
    goalAr: 'حدّث الفريق وقول رأيك باختلاف بأدب واتفقوا على الخطوات.',
    roles: [
      { role: 'Manager', roleAr: 'المدير' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'I would like to add…', ar: 'عايز أضيف…' },
      { en: 'I see your point, but…', ar: 'فاهم وجهة نظرك، لكن…' },
      { en: 'Shall we agree on…?', ar: 'نتفق على…؟' },
    ],
    tips: [
      { en: 'Disagree with the idea, not the person.', ar: 'اختلف مع الفكرة مش مع الشخص.' },
      { en: 'Every meeting should end with owners and dates.', ar: 'كل اجتماع لازم ينتهي بمسؤولين ومواعيد.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Manager',
        line: 'Where are we with the onboarding redesign?',
        lineAr: 'إحنا فين في إعادة تصميم التأهيل؟',
        choices: [
          { text: 'The email sequence is approved, and we have completed the first usability test with five users.', textAr: 'تسلسل الإيميلات اتعتمد، وخلصنا أول اختبار سهولة مع خمسة مستخدمين.', next: 't2', quality: 'great', feedback: 'Concise status with evidence.', feedbackAr: 'تحديث مختصر مع دليل.' },
          { text: 'It is going well.', textAr: 'ماشي كويس.', next: 't2', quality: 'poor', feedback: 'Too vague for a project meeting.', feedbackAr: 'غامض جدًا لاجتماع مشروع.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Manager',
        line: 'I think we should skip testing and launch next week.',
        lineAr: 'أظن نتخطى الاختبار ونطلق الأسبوع الجاي.',
        choices: [
          { text: 'I see your point about speed, but launching without testing risks a costly fix later. Could we do a short test with three users first?', textAr: 'فاهم وجهة نظرك عن السرعة، لكن الإطلاق بدون اختبار ممكن يجيب مشكلة أغلى بعدين. ممكن نعمل اختبار قصير بتلات مستخدمين الأول؟', next: 't3', quality: 'great', feedback: 'Polite disagreement with an alternative.', feedbackAr: 'اختلاف مؤدب مع بديل.' },
          { text: 'That is a bad idea.', textAr: 'دي فكرة وحشة.', next: 't3', quality: 'poor', feedback: 'Too blunt. Explain the risk.', feedbackAr: 'مباشر جدًا. اشرح المخاطرة.' },
          { text: 'Okay, let’s launch.', textAr: 'تمام، يلا نطلق.', next: 't3', quality: 'ok', feedback: 'Accepting may create an avoidable risk.', feedbackAr: 'الموافقة ممكن تعمل مخاطرة.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Manager',
        line: 'Agreed. Let’s confirm next steps.',
        lineAr: 'اتفقنا. نأكد الخطوات الجاية.',
        choices: [
          { text: 'I will run the three-user test by Wednesday and share results on Thursday morning.', textAr: 'هعمل اختبار التلات مستخدمين قبل الأربع وأشارك النتايج الخميس الصبح.', next: 'end', quality: 'great', feedback: 'Owner, action and deadline.', feedbackAr: 'مسؤول + فعل + موعد.' },
          { text: 'Someone should do it.', textAr: 'حد يعملها.', next: 'end', quality: 'poor', feedback: '“Someone” means no one. Take ownership.', feedbackAr: 'Someone معناها مفيش حد. خد المسؤولية.' },
        ],
      },
    ],
  },
  {
    id: 'conv-daily',
    slug: 'daily-conversation',
    title: 'Everyday Small Talk',
    titleAr: 'دردشة يومية',
    level: 'a2',
    setting: 'Meeting a colleague in the office kitchen',
    settingAr: 'تقابل زميل في مطبخ المكتب',
    goal: 'Make small talk naturally and end it politely.',
    goalAr: 'اتكلم في مواضيع خفيفة وانهِ الكلام بأدب.',
    roles: [
      { role: 'Colleague', roleAr: 'الزميل' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'How is it going?', ar: 'الدنيا ماشية إزاي؟' },
      { en: 'Not bad, thanks.', ar: 'مش وحش، شكرًا.' },
      { en: 'Anyway, I’d better get back to work.', ar: 'على العموم، الأحسن أرجع لشغلي.' },
    ],
    tips: [
      { en: 'Ask a light follow-up question.', ar: 'اسأل سؤال متابعة خفيف.' },
      { en: 'Signal clearly when you finish the conversation.', ar: 'وضّح إنك خلصت الكلام.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Colleague',
        line: 'Morning! How is it going?',
        lineAr: 'صباح الخير! الدنيا ماشية إزاي؟',
        choices: [
          { text: 'Not bad, thanks. Busy week! How about you?', textAr: 'مش وحش، شكرًا. أسبوع مشغول! وإنت؟', next: 't2', quality: 'great', feedback: 'Answer plus return question.', feedbackAr: 'إجابة + سؤال متبادل.' },
          { text: 'Fine.', textAr: 'كويس.', next: 't2', quality: 'ok', feedback: 'Add a follow-up to keep it flowing.', feedbackAr: 'ضيف سؤال متابعة.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Colleague',
        line: 'Same here. Did you see the new coffee machine?',
        lineAr: 'وأنا كمان. شفت ماكينة القهوة الجديدة؟',
        choices: [
          { text: 'I did! It makes much better coffee than the old one.', textAr: 'شفتها! بتمع قهوة أحسن من القديمة بكتير.', next: 't3', quality: 'great', feedback: 'Natural comment that continues the topic.', feedbackAr: 'تعليق طبيعي بيكمل الموضوع.' },
          { text: 'No.', textAr: 'لا.', next: 't3', quality: 'poor', feedback: 'This closes the conversation too early.', feedbackAr: 'ده بيقفل المحادثة بدري.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Colleague',
        line: 'True! Right, I should get back to my desk.',
        lineAr: 'صح! خلاص، الأحسن أرجع لمكتبي.',
        choices: [
          { text: 'Same here. See you at the meeting!', textAr: 'وأنا كمان. أشوفك في الاجتماع!', next: 'end', quality: 'great', feedback: 'Friendly, clean ending.', feedbackAr: 'خاتمة ودية وواضحة.' },
          { text: 'Okay.', textAr: 'أوكي.', next: 'end', quality: 'ok', feedback: 'A little cold, but acceptable.', feedbackAr: 'بارد شوية لكن مقبول.' },
        ],
      },
    ],
  },
  {
    id: 'conv-traveling',
    slug: 'traveling',
    title: 'Asking for Directions',
    titleAr: 'السؤال عن الطريق',
    level: 'a2',
    setting: 'A street in London',
    settingAr: 'شارع في لندن',
    goal: 'Ask for directions, repeat them back and thank the person.',
    goalAr: 'اسأل عن الطريق وكرر التعليمات واشكر.',
    roles: [
      { role: 'Local', roleAr: 'شخص محلي' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'Excuse me, how do I get to…?', ar: 'عن إذنك، أوصل إزاي لـ…؟' },
      { en: 'Is it far?', ar: 'بعيد؟' },
      { en: 'turn left / turn right', ar: 'اتجه شمال / يمين' },
      { en: 'straight ahead', ar: 'على طول' },
    ],
    tips: [
      { en: 'Repeat the directions back to confirm.', ar: 'كرر التعليمات للتأكيد.' },
      { en: 'Ask about walking time, not just distance.', ar: 'اسأل عن وقت المشي مش المسافة بس.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Local',
        line: 'Yes? Can I help you?',
        lineAr: 'أيوة؟ أقدر أساعدك؟',
        choices: [
          { text: 'Excuse me, how do I get to the train station?', textAr: 'عن إذنك، أوصل إزاي لمحطة القطر؟', next: 't2', quality: 'great', feedback: 'Polite and direct.', feedbackAr: 'مؤدب ومباشر.' },
          { text: 'Station where?', textAr: 'محطة فين؟', next: 't2', quality: 'poor', feedback: 'This sounds abrupt and unclear.', feedbackAr: 'ده يبان مفاجئ وغير واضح.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Local',
        line: 'Go straight ahead, then turn left at the bank.',
        lineAr: 'امشي على طول، وبعدين خد شمال عند البنك.',
        choices: [
          { text: 'So straight ahead, then left at the bank. Is it far?', textAr: 'يعني على طول وبعدين شمال عند البنك. بعيد؟', next: 't3', quality: 'great', feedback: 'Repeat-back plus a practical question.', feedbackAr: 'تكرار + سؤال عملي.' },
          { text: 'Okay.', textAr: 'أوكي.', next: 't3', quality: 'ok', feedback: 'Repeat directions to be sure.', feedbackAr: 'كرر التعليمات للتأكد.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Local',
        line: 'About ten minutes on foot.',
        lineAr: 'حوالي عشر دقايق مشي.',
        choices: [
          { text: 'That’s helpful. Thank you very much!', textAr: 'ده مفيد جدًا. شكرًا جزيلًا!', next: 'end', quality: 'great', feedback: 'Clear thanks.', feedbackAr: 'شكر واضح.' },
          { text: 'Fine.', textAr: 'طيب.', next: 'end', quality: 'ok', feedback: 'A little abrupt; say thank you.', feedbackAr: 'شوية مختصر؛ قول شكرًا.' },
        ],
      },
    ],
  },
  {
    id: 'conv-workplace',
    slug: 'workplace',
    title: 'Workplace Requests',
    titleAr: 'طلبات في مكان العمل',
    level: 'b1',
    setting: 'Asking a colleague for help',
    settingAr: 'بتطلب مساعدة من زميل',
    goal: 'Ask for help politely and offer something in return.',
    goalAr: 'اطلب مساعدة بأدب واعرض حاجة في مقابل.',
    roles: [
      { role: 'Colleague', roleAr: 'الزميل' },
      { role: 'You', roleAr: 'إنت' },
    ],
    vocab: [
      { en: 'Would you mind…?', ar: 'هل تمانع…؟' },
      { en: 'I can return the favour', ar: 'أقدر أرد الجميل' },
      { en: 'by the end of the day', ar: 'بنهاية اليوم' },
    ],
    tips: [
      { en: 'Give a deadline and the reason for urgency.', ar: 'اذكر الموعد والسبب.' },
      { en: 'Offer to help them another time.', ar: 'اعرض المساعدة في وقت تاني.' },
    ],
    turns: [
      {
        id: 't1',
        speaker: 'Colleague',
        line: 'Hey, do you need anything?',
        lineAr: 'أهلًا، محتاج حاجة؟',
        choices: [
          { text: 'Actually, yes — would you mind checking these figures before I send the report?', textAr: 'في الحقيقة أيوة — تمانع تراجع الأرقام دي قبل ما أبعت التقرير؟', next: 't2', quality: 'great', feedback: 'Polite request with context.', feedbackAr: 'طلب مؤدب مع سياق.' },
          { text: 'Check this.', textAr: 'راجع ده.', next: 't2', quality: 'poor', feedback: 'A command, not a request.', feedbackAr: 'ده أمر مش طلب.' },
        ],
      },
      {
        id: 't2',
        speaker: 'Colleague',
        line: 'Sure. When do you need it?',
        lineAr: 'أكيد. محتاجه امتى؟',
        choices: [
          { text: 'By four if possible, because the client needs it tonight. I can help you with your presentation in return.', textAr: 'الساعة أربعة لو ممكن، لأن العميل محتاجه الليلة. وأقدر أساعدك في العرض في المقابل.', next: 't3', quality: 'great', feedback: 'Deadline, reason and reciprocity.', feedbackAr: 'موعد + سبب + مقابل.' },
          { text: 'Soon.', textAr: 'قريب.', next: 't3', quality: 'ok', feedback: 'Give a specific time.', feedbackAr: 'حدد وقت.' },
        ],
      },
      {
        id: 't3',
        speaker: 'Colleague',
        line: 'Deal. I will take a look after lunch.',
        lineAr: 'اتفقنا. هبص عليها بعد الغدا.',
        choices: [
          { text: 'That’s perfect, thank you. Let me know if anything is unclear.', textAr: 'ممتاز، شكرًا. قولي لو فيه حاجة مش واضحة.', next: 'end', quality: 'great', feedback: 'Warm and collaborative.', feedbackAr: 'دافي وتعاوني.' },
          { text: 'Okay.', textAr: 'أوكي.', next: 'end', quality: 'ok', feedback: 'Fine but a little flat.', feedbackAr: 'تمام لكن بارد.' },
        ],
      },
    ],
  },
];

export const conversationBySlug = Object.fromEntries(conversationScenarios.map((c) => [c.slug, c]));
