import type { VocabWord, CEFR } from '@/lib/types';

type W = [id: string, en: string, ar: string, pos: string, level: CEFR, category: string, example: string, exampleAr: string, ipa?: string, syn?: string, ant?: string];

const rows: W[] = [
  // Daily life
  ['routine', 'routine', 'روتين', 'noun', 'a2', 'daily-life', 'My morning routine takes thirty minutes.', 'روتين الصبح بياخد تلاتين دقيقة.', '/ruːˈtiːn/', 'habit', 'chaos'],
  ['appointment', 'appointment', 'موعد', 'noun', 'a2', 'daily-life', 'I have a dentist appointment at five.', 'عندي موعد عند dentist الساعة خمسة.'],
  ['chores', 'chores', 'أعمال المنزل', 'noun', 'a2', 'daily-life', 'We share the household chores.', 'بنتقاسم أعمال البيت.'],
  ['neighbour', 'neighbour', 'جار', 'noun', 'a2', 'daily-life', 'Our neighbour waters our plants.', 'جارنا بيروي زرعنا.'],
  ['schedule', 'schedule', 'جدول مواعيد', 'noun', 'b1', 'daily-life', 'My schedule is full this week.', 'جدولي مليان الأسبوع ده.', '/ˈʃedjuːl/', 'timetable', ''],
  ['commute', 'commute', 'رحلة الذهاب والعودة للعمل', 'verb', 'b1', 'daily-life', 'I commute by metro every day.', 'بروح الشغل بالمواصلات كل يوم.', '/kəˈmjuːt/'],
  // Family
  ['relative', 'relative', 'قريب (من العيلة)', 'noun', 'a2', 'family', 'My relatives visit us every Eid.', 'أقاربي بيزورونا كل عيد.'],
  ['sibling', 'sibling', 'أخ أو أخت', 'noun', 'b1', 'family', 'Do you have any siblings?', 'عندك إخوات؟'],
  ['supportive', 'supportive', 'داعم', 'adjective', 'b2', 'family', 'My parents are very supportive.', 'أهلي داعمين جدًا.'],
  ['raise', 'raise', 'يربّي', 'verb', 'b1', 'family', 'They raised three children in Cairo.', 'ربّوا ثلاثة أطفال في القاهرة.', '/reɪz/'],
  // Education
  ['curriculum', 'curriculum', 'منهج دراسي', 'noun', 'b2', 'education', 'The school changed its curriculum.', 'المدرسة غيرت منهجها.'],
  ['tuition', 'tuition', 'مصاريف دراسية', 'noun', 'b2', 'education', 'Tuition fees rise every year.', 'مصاريف الدراسة بتزيد كل سنة.'],
  ['scholarship', 'scholarship', 'منحة دراسية', 'noun', 'b1', 'education', 'She won a full scholarship.', 'هي كسبت منحة كاملة.', '/ˈskɒləʃɪp/'],
  ['deadline', 'deadline', 'آخر موعد', 'noun', 'b1', 'education', 'The deadline is next Thursday.', 'آخر موعد الخميس الجاي.'],
  ['assignment', 'assignment', 'واجب / مهمة دراسية', 'noun', 'b1', 'education', 'Submit the assignment online.', 'سلّم الواجب أونلاين.'],
  // University
  ['lecture', 'lecture', 'محاضرة', 'noun', 'b1', 'university', 'The lecture starts at nine.', 'المحاضرة بتبدأ الساعة تسعة.'],
  ['thesis', 'thesis', 'رسالة علمية', 'noun', 'c1', 'university', 'She is writing her master’s thesis.', 'بتكتب رسالة الماجستير بتاعتها.', '/ˈθiːsɪs/'],
  ['seminar', 'seminar', 'ندوة / حلقة نقاش', 'noun', 'b2', 'university', 'We discussed the paper in the seminar.', 'ناقشنا البحث في الندوة.'],
  ['undergraduate', 'undergraduate', 'طالب بكالوريوس', 'noun', 'b2', 'university', 'He is an undergraduate in engineering.', 'هو طالب بكالوريوس هندسة.'],
  // Technology
  ['device', 'device', 'جهاز', 'noun', 'a2', 'technology', 'This device needs charging.', 'الجهاز ده محتاج شحن.'],
  ['software', 'software', 'برمجيات', 'noun', 'b1', 'technology', 'The software was updated overnight.', 'البرمجيات اتحدثت بالليل.'],
  ['update', 'update', 'تحديث', 'noun', 'b1', 'technology', 'Install the latest update.', 'ثبّت آخر تحديث.'],
  ['backup', 'backup', 'نسخة احتياطية', 'noun', 'b2', 'technology', 'Always keep a backup of your files.', 'خلي دايمًا نسخة احتياطية من ملفاتك.'],
  ['browse', 'browse', 'يتصفح', 'verb', 'b1', 'technology', 'She browsed the site for hours.', 'اتصفحت الموقع لساعات.'],
  // Programming
  ['variable', 'variable', 'متغير', 'noun', 'b2', 'programming', 'Declare the variable before using it.', 'اعلن المتغير قبل استخدامه.'],
  ['function', 'function', 'دالة', 'noun', 'b2', 'programming', 'The function returns a list.', 'الدالة بترجع قائمة.'],
  ['debug', 'debug', 'يتتبع الأخطاء', 'verb', 'b2', 'programming', 'We debugged the code all night.', 'اتبعنا الأخطاء في الكود طول الليل.'],
  ['deploy', 'deploy', 'ينشر (تطبيق)', 'verb', 'c1', 'programming', 'They deploy every Friday.', 'بينشروا كل جمعة.', '/dɪˈplɔɪ/', 'release', 'roll back'],
  ['repository', 'repository', 'مستودع كود', 'noun', 'c1', 'programming', 'Clone the repository first.', 'اعمل clone للمستودع الأول.'],
  ['algorithm', 'algorithm', 'خوارزمية', 'noun', 'b2', 'programming', 'This algorithm sorts the data quickly.', 'الخوارزمية دي بترتب البيانات بسرعة.'],
  // Engineering
  ['tolerance', 'tolerance', 'تفاوت مسموح', 'noun', 'c1', 'engineering', 'The part must fit within 0.1 mm tolerance.', 'القطعة لازم تكون في حدود تفاوت ٠٫١ مم.'],
  ['load', 'load', 'حِمل', 'noun', 'b2', 'engineering', 'The bridge can support a heavy load.', 'الكوبري بيتحمل حِمل تقيل.'],
  ['troubleshoot', 'troubleshoot', 'يستكشف الأعطال', 'verb', 'c1', 'engineering', 'Engineers troubleshoot the motor.', 'المهندسين بيستكشفوا عطل الموتور.'],
  ['maintenance', 'maintenance', 'صيانة', 'noun', 'b2', 'engineering', 'Regular maintenance prevents failures.', 'الصيانة المنتظمة بتمنع الأعطال.'],
  // Business
  ['revenue', 'revenue', 'إيرادات', 'noun', 'b2', 'business', 'Revenue grew by twelve percent.', 'الإيرادات زادت ١٢٪.', '/ˈrevənjuː/'],
  ['stakeholder', 'stakeholder', 'صاحب مصلحة', 'noun', 'c1', 'business', 'We informed all stakeholders.', 'بلّغنا كل أصحاب المصلحة.'],
  ['negotiate', 'negotiate', 'يتفاوض', 'verb', 'b2', 'business', 'They negotiated a better price.', 'تفاوضوا على سعر أحسن.'],
  ['profit', 'profit', 'ربح', 'noun', 'b1', 'business', 'The company made a profit this year.', 'الشركة عملت ربح السنة دي.'],
  ['invoice', 'invoice', 'فاتورة', 'noun', 'b2', 'business', 'Please send the invoice by email.', 'ابعتلنا الفاتورة على الإيميل.'],
  ['deadline extension', 'deadline extension', 'تمديد الموعد النهائي', 'noun', 'b2', 'business', 'The client asked for a deadline extension.', 'العميل طلب تمديد الموعد النهائي.'],
  // Jobs
  ['application', 'application', 'طلب تقديم', 'noun', 'b1', 'jobs', 'Send your application by Friday.', 'ابعت طلبك قبل الجمعة.'],
  ['interview', 'interview', 'مقابلة عمل', 'noun', 'a2', 'jobs', 'The interview lasted forty minutes.', 'المقابلة استمرت ٤٠ دقيقة.'],
  ['candidate', 'candidate', 'متقدم للوظيفة', 'noun', 'b2', 'jobs', 'The candidate had strong skills.', 'المتقدم كان عنده مهارات قوية.'],
  ['reference', 'reference', 'توصية / مرجع', 'noun', 'b2', 'jobs', 'Provide two references.', 'قدّم توصيتين.'],
  ['salary', 'salary', 'راتب', 'noun', 'a2', 'jobs', 'The salary is paid monthly.', 'الراتب بيتدفع شهريًا.'],
  ['promotion', 'promotion', 'ترقية', 'noun', 'b1', 'jobs', 'She got a promotion last month.', 'خدت ترقية الشهر اللي فات.'],
  // Interviews
  ['strength', 'strength', 'نقطة قوة', 'noun', 'b1', 'interviews', 'My main strength is problem solving.', 'أكبر نقطة قوة عندي حل المشاكل.'],
  ['weakness', 'weakness', 'نقطة ضعف', 'noun', 'b1', 'interviews', 'I turned my weakness into a goal.', 'حوّلت نقطة ضعفي لهدف.'],
  ['experience', 'experience', 'خبرة', 'noun', 'a2', 'interviews', 'I have three years of experience.', 'عندي ثلاث سنين خبرة.'],
  ['achievement', 'achievement', 'إنجاز', 'noun', 'b2', 'interviews', 'My biggest achievement was leading a team.', 'أكبر إنجاز ليا كان قيادة فريق.'],
  // Travel
  ['boarding', 'boarding', 'صعود الطائرة', 'noun', 'b1', 'travel', 'Boarding starts at gate 12.', 'الصعود يبدأ من بوابة ١٢.'],
  ['luggage', 'luggage', 'أمتعة', 'noun', 'a2', 'travel', 'My luggage was too heavy.', 'أمتعتي كانت تقيلة.'],
  ['reservation', 'reservation', 'حجز', 'noun', 'a2', 'travel', 'I have a reservation for two nights.', 'عندي حجز لليلتين.'],
  ['departure', 'departure', 'مغادرة', 'noun', 'b1', 'travel', 'Check the departure time online.', 'اتأكد من وقت المغادرة أونلاين.'],
  ['landmark', 'landmark', 'معلم سياحي', 'noun', 'b2', 'travel', 'The citadel is a famous landmark.', 'القلعة معلم سياحي مشهور.'],
  // Food
  ['ingredient', 'ingredient', 'مكوّن', 'noun', 'b1', 'food', 'This dish has five ingredients.', 'الطبق ده فيه خمس مكونات.'],
  ['delicious', 'delicious', 'لذيذ', 'adjective', 'a1', 'food', 'The soup was delicious.', 'الشوربة كانت لذيذة.'],
  ['recipe', 'recipe', 'وصفة', 'noun', 'a2', 'food', 'Follow the recipe carefully.', 'اتبع الوصفة بدقة.'],
  ['vegetarian', 'vegetarian', 'نباتي', 'adjective', 'b1', 'food', 'Do you have a vegetarian option?', 'عندكم خيار نباتي؟'],
  ['spicy', 'spicy', 'حار', 'adjective', 'a2', 'food', 'I love spicy food.', 'بحب الأكل الحار.'],
  // Shopping
  ['discount', 'discount', 'خصم', 'noun', 'a2', 'shopping', 'There is a twenty percent discount.', 'فيه خصم ٢٠٪.'],
  ['refund', 'refund', 'استرداد المبلغ', 'noun', 'b1', 'shopping', 'Can I get a refund?', 'ممكن استرد المبلغ؟'],
  ['receipt', 'receipt', 'إيصال', 'noun', 'a2', 'shopping', 'Keep your receipt.', 'احتفظ بالإيصال.', '/rɪˈsiːt/'],
  ['bargain', 'bargain', 'صفقة رخيصة', 'noun', 'b2', 'shopping', 'That jacket was a real bargain.', 'الجاكيت كان صفقة فعلًا.'],
  // Health
  ['symptom', 'symptom', 'عَرَض مرضي', 'noun', 'b2', 'health', 'Fever is a common symptom.', 'الحمى عَرَض شائع.'],
  ['prescription', 'prescription', 'روشتة', 'noun', 'b2', 'health', 'The doctor gave me a prescription.', 'الدكتور كتبلي روشتة.'],
  ['exhausted', 'exhausted', 'مرهق', 'adjective', 'b1', 'health', 'I felt exhausted after work.', 'حسيت بإرهاق بعد الشغل.'],
  ['recovery', 'recovery', 'تعافي', 'noun', 'b2', 'health', 'Rest speeds up recovery.', 'الراحة بتسرّع التعافي.'],
  ['wellbeing', 'wellbeing', 'رفاهية وصحة نفسية', 'noun', 'c1', 'health', 'Sleep improves your wellbeing.', 'النوم بيحسّن صحتك النفسية.'],
  // Communication
  ['clarify', 'clarify', 'يوضّح', 'verb', 'b2', 'communication', 'Could you clarify that point?', 'ممكن توضح النقطة دي؟'],
  ['misunderstanding', 'misunderstanding', 'سوء فهم', 'noun', 'b1', 'communication', 'It was just a misunderstanding.', 'كان مجرد سوء فهم.'],
  ['feedback', 'feedback', 'ملاحظات / تقييم', 'noun', 'b1', 'communication', 'Thank you for your feedback.', 'شكرًا على ملاحظاتك.'],
  ['articulate', 'articulate', 'فصيح / يعبّر بوضوح', 'verb', 'c1', 'communication', 'She articulated her ideas clearly.', 'عبّرت عن أفكارها بوضوح.'],
  // Relationships
  ['trust', 'trust', 'ثقة', 'noun', 'b1', 'relationships', 'Trust takes time to build.', 'الثقة بتحتاج وقت تُبنى.'],
  ['respect', 'respect', 'احترام', 'noun', 'a2', 'relationships', 'Mutual respect is essential.', 'الاحترام المتبادل أساسي.'],
  ['loyal', 'loyal', 'مخلص', 'adjective', 'b2', 'relationships', 'A loyal friend never leaves you.', 'الصديق المخلص مايسيبكش.'],
  ['argument', 'argument', 'خِلاف', 'noun', 'b1', 'relationships', 'They had a small argument.', 'حصل بينهم خلاف صغير.'],
  // Emotions
  ['anxious', 'anxious', 'قلقان', 'adjective', 'b2', 'emotions', 'I feel anxious before exams.', 'بحس بقلق قبل الامتحانات.', '/ˈæŋkʃəs/', 'nervous', 'calm'],
  ['grateful', 'grateful', 'ممتن', 'adjective', 'b1', 'emotions', 'I am grateful for your help.', 'ممتن لمساعدتك.'],
  ['relieved', 'relieved', 'مرتاح (بعد قلق)', 'adjective', 'b2', 'emotions', 'I was relieved to hear the news.', 'ارتاحت لما سمعت الخبر.'],
  ['confident', 'confident', 'واثق', 'adjective', 'b1', 'emotions', 'She feels confident speaking English.', 'هي بتحس بثقة وهي بتتكلم إنجليزي.'],
  ['frustrated', 'frustrated', 'محبَط', 'adjective', 'b2', 'emotions', 'He was frustrated with the delay.', 'كان محبط من التأخير.'],
  // Nature
  ['sustainable', 'sustainable', 'مستدام', 'adjective', 'b2', 'nature', 'We need sustainable solutions.', 'محتاجين حلول مستدامة.'],
  ['pollution', 'pollution', 'تلوث', 'noun', 'b1', 'nature', 'Air pollution is rising in cities.', 'تلوث الهوا بيزيد في المدن.'],
  ['climate', 'climate', 'مناخ', 'noun', 'b1', 'nature', 'The climate is changing quickly.', 'المناخ بيتغير بسرعة.'],
  ['renewable', 'renewable', 'متجدد', 'adjective', 'b2', 'nature', 'Solar power is renewable energy.', 'الطاقة الشمسية طاقة متجددة.'],
  // Science
  ['hypothesis', 'hypothesis', 'فرضية', 'noun', 'c1', 'science', 'The experiment tested the hypothesis.', 'التجربة اختبرت الفرضية.'],
  ['evidence', 'evidence', 'دليل', 'noun', 'b2', 'science', 'There is strong evidence for the theory.', 'فيه دليل قوي على النظرية.'],
  ['experiment', 'experiment', 'تجربة علمية', 'noun', 'b1', 'science', 'The experiment produced clear results.', 'التجربة طلعت نتايج واضحة.'],
  ['molecule', 'molecule', 'جزيء', 'noun', 'c1', 'science', 'Water molecules contain hydrogen.', 'جزيئات الماء فيها هيدروجين.'],
  // Finance
  ['budget', 'budget', 'ميزانية', 'noun', 'b2', 'finance', 'We set a monthly budget.', 'حددنا ميزانية شهرية.'],
  ['investment', 'investment', 'استثمار', 'noun', 'b2', 'finance', 'Education is the best investment.', 'التعليم أحسن استثمار.'],
  ['debt', 'debt', 'دَين', 'noun', 'b2', 'finance', 'He paid off all his debt.', 'سدد كل ديونه.', '/det/'],
  ['savings', 'savings', 'مدخرات', 'noun', 'b1', 'finance', 'Her savings grew slowly.', 'مدخراتها نمت ببطء.'],
  ['interest rate', 'interest rate', 'سعر الفائدة', 'noun', 'c1', 'finance', 'The interest rate went up.', 'سعر الفائدة زاد.'],
  // Media
  ['headline', 'headline', 'عنوان رئيسي', 'noun', 'b1', 'media', 'The headline caught my attention.', 'العنوان الرئيسي جذب انتباهي.'],
  ['journalist', 'journalist', 'صحفي', 'noun', 'b1', 'media', 'The journalist interviewed the mayor.', 'الصحفي قابل المحافظ.'],
  ['bias', 'bias', 'تحيّز', 'noun', 'c1', 'media', 'Check the article for bias.', 'اتأكد من التحيّز في المقال.'],
  ['broadcast', 'broadcast', 'يبث', 'verb', 'b2', 'media', 'The match was broadcast live.', 'الماتش اتبث مباشر.'],
  // Advanced
  ['meticulous', 'meticulous', 'دقيق جدًا', 'adjective', 'c1', 'advanced', 'She is meticulous about details.', 'هي دقيقة جدًا في التفاصيل.', '/məˈtɪkjələs/', 'thorough', 'careless'],
  ['resilient', 'resilient', 'مرن / سريع التعافي', 'adjective', 'c1', 'advanced', 'Resilient people recover quickly.', 'الناس المرنة بتتعافى بسرعة.'],
  ['ambiguous', 'ambiguous', 'غامض / ملتبس', 'adjective', 'c1', 'advanced', 'The instructions were ambiguous.', 'التعليمات كانت ملتبسة.'],
  ['inevitable', 'inevitable', 'محتم لا مفر منه', 'adjective', 'c1', 'advanced', 'Change is inevitable.', 'التغيير محتم لا مفر منه.'],
  ['compelling', 'compelling', 'مقنع بقوة', 'adjective', 'c1', 'advanced', 'She made a compelling argument.', 'قدمت حجة مقنعة بقوة.'],
  ['ubiquitous', 'ubiquitous', 'منتشر في كل مكان', 'adjective', 'c2', 'advanced', 'Smartphones are ubiquitous today.', 'الموبايلات الذكية منتشرة في كل مكان النهاردة.'],
  // Social / opportunity
  ['opportunity', 'opportunity', 'فرصة', 'noun', 'a2', 'daily-life', 'This is a great opportunity to learn.', 'دي فرصة عظيمة تتعلم.'],
  ['improve', 'improve', 'يحسّن', 'verb', 'a2', 'daily-life', 'I want to improve my English.', 'عايز أحسّن إنجليزيتي.'],
  ['challenge', 'challenge', 'تحدي', 'noun', 'b1', 'daily-life', 'Speaking is my biggest challenge.', 'المحادثة أكبر تحدي عندي.'],
  ['responsibility', 'responsibility', 'مسؤولية', 'noun', 'b1', 'jobs', 'Meeting deadlines is my responsibility.', 'الالتزام بالمواعيد مسؤوليتي.'],
];

export const coreWordEntries: VocabWord[] = rows.map(([id, en, ar, pos, level, category, example, exampleAr, ipa, synonyms, antonyms]) => ({
  id: `word-${id}`,
  en,
  ar,
  pos,
  level,
  category,
  example,
  exampleAr,
  ipa,
  synonyms: synonyms ? synonyms.split(', ') : undefined,
  antonyms: antonyms ? antonyms.split(', ') : undefined,
}));
