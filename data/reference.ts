/**
 * Printable reference material used by the Resources hub.
 * Kept as plain arrays so the whole page is static and searchable.
 */

export type PhrasalVerb = {
  verb: string;
  ar: string;
  meaning: string;
  meaningAr: string;
  example: string;
  exampleAr: string;
  group: 'everyday' | 'work' | 'travel' | 'social';
  separable?: boolean;
};

export const phrasalVerbs: PhrasalVerb[] = [
  { verb: 'get up', ar: 'يقوم من النوم', meaning: 'to leave your bed', meaningAr: 'يسيب السرير', example: 'I get up at six on weekdays.', exampleAr: 'بقوم الساعة ستة في أيام الأسبوع.', group: 'everyday' },
  { verb: 'turn on', ar: 'يشغّل', meaning: 'to start a device', meaningAr: 'يشغل جهاز', example: 'Turn on the lights, please.', exampleAr: 'شغّل النور من فضلك.', group: 'everyday', separable: true },
  { verb: 'turn off', ar: 'يقفل', meaning: 'to stop a device', meaningAr: 'يقفل جهاز', example: 'Turn off the AC before you leave.', exampleAr: 'اقفل التكييف قبل ما تمشي.', group: 'everyday', separable: true },
  { verb: 'put on', ar: 'يلبس', meaning: 'to dress in something', meaningAr: 'يلبس حاجة', example: 'Put on your jacket, it is cold.', exampleAr: 'البس الجاكيت، الجو بارد.', group: 'everyday', separable: true },
  { verb: 'take off', ar: 'يقلع / يقلع الطايرة', meaning: 'to remove clothing; (plane) to leave the ground', meaningAr: 'يقلع هدوم أو الطيارة تقلع', example: 'The plane takes off at 9:40.', exampleAr: 'الطيارة بتقلع الساعة ٩:٤٠.', group: 'travel' },
  { verb: 'throw away', ar: 'يرمي', meaning: 'to discard', meaningAr: 'يرمي حاجة في الزبالة', example: 'Do not throw away the receipt.', exampleAr: 'ماترميش الفاتورة.', group: 'everyday', separable: true },
  { verb: 'look after', ar: 'يعتني بـ', meaning: 'to take care of', meaningAr: 'يعتني بحاجة أو حد', example: 'She looks after her little brother.', exampleAr: 'هي بتعتني بأخوها الصغير.', group: 'everyday' },
  { verb: 'look for', ar: 'يدور على', meaning: 'to search for', meaningAr: 'يبحث عن', example: 'I am looking for my keys.', exampleAr: 'بدور على مفاتيحي.', group: 'everyday' },
  { verb: 'look forward to', ar: 'يتطلع لـ', meaning: 'to feel excited about a future event (+ noun / -ing)', meaningAr: 'متحمس لحاجة جاية (+ اسم أو فعل بـ ing)', example: 'I look forward to meeting the team.', exampleAr: 'متطلع لمقابلة الفريق.', group: 'work' },
  { verb: 'find out', ar: 'يكتشف', meaning: 'to discover information', meaningAr: 'يعرف معلومة', example: 'We found out the results yesterday.', exampleAr: 'عرفنا النتايج امبارح.', group: 'everyday' },
  { verb: 'give up', ar: 'يستسلم', meaning: 'to stop trying', meaningAr: 'يبطل محاولة', example: 'Do not give up after one mistake.', exampleAr: 'ماتستسلمش بعد غلطة واحدة.', group: 'everyday' },
  { verb: 'carry on', ar: 'يكمل', meaning: 'to continue', meaningAr: 'يستمر', example: 'Carry on with the exercise.', exampleAr: 'كمّل التمرين.', group: 'everyday' },
  { verb: 'set up', ar: 'يظبط / يأسس', meaning: 'to arrange or establish', meaningAr: 'يرتب أو يؤسس', example: 'Can you set up the meeting room?', exampleAr: 'تقدر تظبط قاعة الاجتماع؟', group: 'work', separable: true },
  { verb: 'fill in', ar: 'يملا', meaning: 'to complete (a form)', meaningAr: 'يكمل نموذج', example: 'Fill in this form, please.', exampleAr: 'املا الفورم ده من فضلك.', group: 'work', separable: true },
  { verb: 'sort out', ar: 'يحل / يرتب', meaning: 'to resolve or organise', meaningAr: 'يحل مشكلة أو يرتب', example: 'I will sort out the invoice today.', exampleAr: 'هحل موضوع الفاتورة النهارده.', group: 'work', separable: true },
  { verb: 'work out', ar: 'يتمرن / يطلع نتيجة', meaning: 'to exercise; to end successfully; to calculate', meaningAr: 'يتمرن أو يطلع حاجة صح', example: 'It worked out better than we expected.', exampleAr: 'طلعت أحسن من اللي توقعناه.', group: 'work' },
  { verb: 'follow up', ar: 'يتابع', meaning: 'to check on something later', meaningAr: 'يتابع بعد فترة', example: 'I will follow up with the client on Sunday.', exampleAr: 'هتابع مع العميل يوم الحد.', group: 'work' },
  { verb: 'point out', ar: 'يشير لـ', meaning: 'to draw attention to', meaningAr: 'يلفت النظر لحاجة', example: 'She pointed out a mistake in the report.', exampleAr: 'لفتت النظر لغلطة في التقرير.', group: 'work', separable: true },
  { verb: 'deal with', ar: 'يتعامل مع', meaning: 'to handle', meaningAr: 'يتعامل مع', example: 'Who deals with complaints?', exampleAr: 'مين اللي بيتعامل مع الشكاوى؟', group: 'work' },
  { verb: 'take over', ar: 'يتولى', meaning: 'to assume control', meaningAr: 'ياخد المسؤولية', example: 'Nour will take over the project next month.', exampleAr: 'نور هتتولى المشروع الشهر الجاي.', group: 'work' },
  { verb: 'hand in', ar: 'يسلّم', meaning: 'to submit', meaningAr: 'يسلم حاجة رسميًا', example: 'Hand in your assignment by Thursday.', exampleAr: 'سلّم الواجب يوم الخميس.', group: 'work', separable: true },
  { verb: 'check in', ar: 'يعمل check-in', meaning: 'to register at a hotel or airport', meaningAr: 'يسجل في فندق أو مطار', example: 'We checked in at noon.', exampleAr: 'عملنا تشيك إن الساعة ١٢.', group: 'travel' },
  { verb: 'check out', ar: 'يسيب الفندق', meaning: 'to leave a hotel; to look at something', meaningAr: 'يسيب الفندق أو يبص على حاجة', example: 'Check-out is at eleven.', exampleAr: 'الخروج الساعة ١١.', group: 'travel' },
  { verb: 'get on', ar: 'يركب', meaning: 'to board (bus, train, plane)', meaningAr: 'يركب مواصلة', example: 'Get on the metro at Sidi Gaber.', exampleAr: 'اركب المترو من سيدي جابر.', group: 'travel' },
  { verb: 'get off', ar: 'ينزل', meaning: 'to leave a vehicle', meaningAr: 'ينزل من مواصلة', example: 'Get off at the third stop.', exampleAr: 'انزل عند المحطة التالتة.', group: 'travel' },
  { verb: 'set off', ar: 'يبدأ الرحلة', meaning: 'to start a journey', meaningAr: 'يبدأ السفر', example: 'We set off before sunrise.', exampleAr: 'بدأنا الرحلة قبل الشروق.', group: 'travel' },
  { verb: 'pick up', ar: 'ياخد حد بالعربية', meaning: 'to collect someone or something', meaningAr: 'ياخد حد أو حاجة', example: 'He will pick you up at the airport.', exampleAr: 'هياخدك من المطار.', group: 'travel', separable: true },
  { verb: 'drop off', ar: 'يوصل حد', meaning: 'to take someone somewhere and leave them', meaningAr: 'يوصل حد ويسيبه', example: 'Can you drop me off at the station?', exampleAr: 'تقدر توصلني المحطة؟', group: 'travel', separable: true },
  { verb: 'run out of', ar: 'يخلص منه', meaning: 'to have no more of something', meaningAr: 'يخلص منه', example: 'We ran out of petrol on the coast road.', exampleAr: 'خلّص البنزين على طريق الساحل.', group: 'travel' },
  { verb: 'get around', ar: 'يتنقل', meaning: 'to move from place to place', meaningAr: 'يتحرك من مكان لمكان', example: 'It is easy to get around Alexandria by tram.', exampleAr: 'سهل تتنقل في إسكندرية بالترام.', group: 'travel' },
  { verb: 'hang out', ar: 'يتجمع / يتسكع', meaning: 'to spend time socially', meaningAr: 'يقضي وقت مع أصحابه', example: 'We hang out by the corniche on Fridays.', exampleAr: 'بنتجمع على الكورنيش يوم الجمعة.', group: 'social' },
  { verb: 'catch up', ar: 'ياخد أخبار', meaning: 'to exchange news after time apart', meaningAr: 'يعرف أخبار بعد غياب', example: 'Let us catch up over coffee.', exampleAr: 'خلينا نتكلم على قهوة.', group: 'social' },
  { verb: 'bring up', ar: 'يربي / يفتح موضوع', meaning: 'to raise a child; to mention a topic', meaningAr: 'يربي طفل أو يفتح موضوع', example: 'She brought up the budget at dinner — awkward.', exampleAr: 'فتحت موضوع الميزانية على العشاء — موقف محرج.', group: 'social' },
  { verb: 'get along with', ar: 'يتفاهم مع', meaning: 'to have a good relationship', meaningAr: 'علاقته كويسة مع حد', example: 'I get along with my new team.', exampleAr: 'بتفاهم مع فريقي الجديد.', group: 'social' },
  { verb: 'turn down', ar: 'يرفض', meaning: 'to reject an offer', meaningAr: 'يرفض عرض', example: 'He turned down the job in Dubai.', exampleAr: 'رفض الوظيفة في دبي.', group: 'work', separable: true },
  { verb: 'put off', ar: 'يأجل', meaning: 'to postpone', meaningAr: 'يأجل', example: 'They put off the exam until January.', exampleAr: 'أجلوا الامتحان لشهر يناير.', group: 'work', separable: true },
  { verb: 'go over', ar: 'يراجع', meaning: 'to review carefully', meaningAr: 'يراجع بالتفصيل', example: 'Let us go over the numbers again.', exampleAr: 'خلينا نراجع الأرقام تاني.', group: 'work' },
  { verb: 'come up with', ar: 'يجيب فكرة', meaning: 'to produce an idea or solution', meaningAr: 'يطلع بفكرة', example: 'She came up with a cheaper design.', exampleAr: 'طلعت بتصميم أرخص.', group: 'work' },
  { verb: 'look into', ar: 'يبحث في', meaning: 'to investigate', meaningAr: 'يحقق في', example: 'We are looking into the delay.', exampleAr: 'بنحقق في التأخير.', group: 'work' },
  { verb: 'break down', ar: 'يتعطل', meaning: 'to stop working', meaningAr: 'يتعطل', example: 'The car broke down outside Damanhur.', exampleAr: 'العربية عطلت بره دمنهور.', group: 'travel' },
  { verb: 'hold on', ar: 'استنى', meaning: 'to wait', meaningAr: 'يستنى', example: 'Hold on, I will check the schedule.', exampleAr: 'استنى، هشوف الجدول.', group: 'everyday' },
];

export type IrregularVerb = {
  base: string;
  past: string;
  participle: string;
  ar: string;
  pattern: 'same' | 'vowel' | 'en' | 'other';
};

export const irregularVerbs: IrregularVerb[] = [
  { base: 'be', past: 'was / were', participle: 'been', ar: 'يكون', pattern: 'other' },
  { base: 'become', past: 'became', participle: 'become', ar: 'يصبح', pattern: 'vowel' },
  { base: 'begin', past: 'began', participle: 'begun', ar: 'يبدأ', pattern: 'vowel' },
  { base: 'break', past: 'broke', participle: 'broken', ar: 'يكسر', pattern: 'en' },
  { base: 'bring', past: 'brought', participle: 'brought', ar: 'يجيب', pattern: 'same' },
  { base: 'build', past: 'built', participle: 'built', ar: 'يبني', pattern: 'same' },
  { base: 'buy', past: 'bought', participle: 'bought', ar: 'يشتري', pattern: 'same' },
  { base: 'catch', past: 'caught', participle: 'caught', ar: 'يمسك', pattern: 'same' },
  { base: 'choose', past: 'chose', participle: 'chosen', ar: 'يختار', pattern: 'en' },
  { base: 'come', past: 'came', participle: 'come', ar: 'يجي', pattern: 'vowel' },
  { base: 'cost', past: 'cost', participle: 'cost', ar: 'يكلف', pattern: 'same' },
  { base: 'cut', past: 'cut', participle: 'cut', ar: 'يقطع', pattern: 'same' },
  { base: 'do', past: 'did', participle: 'done', ar: 'يعمل', pattern: 'en' },
  { base: 'draw', past: 'drew', participle: 'drawn', ar: 'يرسم', pattern: 'en' },
  { base: 'drink', past: 'drank', participle: 'drunk', ar: 'يشرب', pattern: 'vowel' },
  { base: 'drive', past: 'drove', participle: 'driven', ar: 'يسوق', pattern: 'en' },
  { base: 'eat', past: 'ate', participle: 'eaten', ar: 'ياكل', pattern: 'en' },
  { base: 'fall', past: 'fell', participle: 'fallen', ar: 'يقع', pattern: 'en' },
  { base: 'feel', past: 'felt', participle: 'felt', ar: 'يحس', pattern: 'same' },
  { base: 'fight', past: 'fought', participle: 'fought', ar: 'يقاتل', pattern: 'same' },
  { base: 'find', past: 'found', participle: 'found', ar: 'يلاقي', pattern: 'same' },
  { base: 'fly', past: 'flew', participle: 'flown', ar: 'يطير', pattern: 'en' },
  { base: 'forget', past: 'forgot', participle: 'forgotten', ar: 'ينسى', pattern: 'en' },
  { base: 'get', past: 'got', participle: 'got / gotten', ar: 'يحصل على', pattern: 'same' },
  { base: 'give', past: 'gave', participle: 'given', ar: 'يدي', pattern: 'en' },
  { base: 'go', past: 'went', participle: 'gone', ar: 'يروح', pattern: 'other' },
  { base: 'grow', past: 'grew', participle: 'grown', ar: 'يكبر', pattern: 'en' },
  { base: 'have', past: 'had', participle: 'had', ar: 'يملك', pattern: 'same' },
  { base: 'hear', past: 'heard', participle: 'heard', ar: 'يسمع', pattern: 'same' },
  { base: 'hold', past: 'held', participle: 'held', ar: 'يمسك', pattern: 'same' },
  { base: 'keep', past: 'kept', participle: 'kept', ar: 'يحفظ', pattern: 'same' },
  { base: 'know', past: 'knew', participle: 'known', ar: 'يعرف', pattern: 'en' },
  { base: 'leave', past: 'left', participle: 'left', ar: 'يسيب', pattern: 'same' },
  { base: 'lend', past: 'lent', participle: 'lent', ar: 'يسلف', pattern: 'same' },
  { base: 'lose', past: 'lost', participle: 'lost', ar: 'يخسر', pattern: 'same' },
  { base: 'make', past: 'made', participle: 'made', ar: 'يعمل', pattern: 'same' },
  { base: 'mean', past: 'meant', participle: 'meant', ar: 'يعني', pattern: 'same' },
  { base: 'meet', past: 'met', participle: 'met', ar: 'يقابل', pattern: 'same' },
  { base: 'pay', past: 'paid', participle: 'paid', ar: 'يدفع', pattern: 'same' },
  { base: 'put', past: 'put', participle: 'put', ar: 'يحط', pattern: 'same' },
  { base: 'read', past: 'read', participle: 'read', ar: 'يقرأ', pattern: 'same' },
  { base: 'ride', past: 'rode', participle: 'ridden', ar: 'يركب', pattern: 'en' },
  { base: 'ring', past: 'rang', participle: 'rung', ar: 'يرن', pattern: 'vowel' },
  { base: 'rise', past: 'rose', participle: 'risen', ar: 'يرتفع', pattern: 'en' },
  { base: 'run', past: 'ran', participle: 'run', ar: 'يجري', pattern: 'vowel' },
  { base: 'say', past: 'said', participle: 'said', ar: 'يقول', pattern: 'same' },
  { base: 'see', past: 'saw', participle: 'seen', ar: 'يشوف', pattern: 'en' },
  { base: 'sell', past: 'sold', participle: 'sold', ar: 'يبيع', pattern: 'same' },
  { base: 'send', past: 'sent', participle: 'sent', ar: 'يبعت', pattern: 'same' },
  { base: 'sing', past: 'sang', participle: 'sung', ar: 'يغني', pattern: 'vowel' },
  { base: 'sit', past: 'sat', participle: 'sat', ar: 'يقعد', pattern: 'vowel' },
  { base: 'sleep', past: 'slept', participle: 'slept', ar: 'ينام', pattern: 'same' },
  { base: 'speak', past: 'spoke', participle: 'spoken', ar: 'يتكلم', pattern: 'en' },
  { base: 'spend', past: 'spent', participle: 'spent', ar: 'يصرف', pattern: 'same' },
  { base: 'stand', past: 'stood', participle: 'stood', ar: 'يقف', pattern: 'same' },
  { base: 'steal', past: 'stole', participle: 'stolen', ar: 'يسرق', pattern: 'en' },
  { base: 'swim', past: 'swam', participle: 'swum', ar: 'يعوم', pattern: 'vowel' },
  { base: 'take', past: 'took', participle: 'taken', ar: 'ياخد', pattern: 'en' },
  { base: 'teach', past: 'taught', participle: 'taught', ar: 'يدرّس', pattern: 'same' },
  { base: 'tell', past: 'told', participle: 'told', ar: 'يقول', pattern: 'same' },
  { base: 'think', past: 'thought', participle: 'thought', ar: 'يفكر', pattern: 'same' },
  { base: 'understand', past: 'understood', participle: 'understood', ar: 'يفهم', pattern: 'same' },
  { base: 'wake', past: 'woke', participle: 'woken', ar: 'يصحى', pattern: 'en' },
  { base: 'wear', past: 'wore', participle: 'worn', ar: 'يلبس', pattern: 'en' },
  { base: 'win', past: 'won', participle: 'won', ar: 'يكسب', pattern: 'same' },
  { base: 'write', past: 'wrote', participle: 'written', ar: 'يكتب', pattern: 'en' },
];

export const studyPlan = [
  { day: 'Day 1–7', focus: 'Foundation', focusAr: 'الأساس', tasks: ['One grammar topic per day, read the rule then do the exercise', 'Ten words a day from one category, say each one aloud', 'One listening track at your level with the transcript'], tasksAr: ['موضوع جرامر يوميًا: اقرأ القاعدة وبعدين اعمل التمرين', 'عشر كلمات يوميًا من تصنيف واحد، قولها بصوت عالي', 'تراك استماع واحد في مستواك مع النص'] },
  { day: 'Day 8–14', focus: 'Production', focusAr: 'الإنتاج', tasks: ['One conversation scenario per day — record yourself', 'Write one short email or paragraph and check the report', 'Review the words you saved on days 1–7'], tasksAr: ['سيناريو محادثة يوميًا — سجّل نفسك', 'اكتب إيميل أو فقرة قصيرة وشوف التقرير', 'راجع الكلمات اللي حفظتها من أيام ١–٧'] },
  { day: 'Day 15–21', focus: 'Fluency', focusAr: 'الطلاقة', tasks: ['Swap reading for listening on alternate days', 'Speak for two minutes on a random topic without stopping', 'Take a quiz in each academy and note every mistake'], tasksAr: ['بدّل القراءة بالاستماع يوم بعد يوم', 'اتكلم دقيقتين عن موضوع عشوائي بدون توقف', 'خد كويز في كل أكاديمية ولاحظ كل غلطة'] },
  { day: 'Day 22–30', focus: 'Assessment', focusAr: 'التقييم', tasks: ['Retake the placement test and compare the estimate', 'Finish one certifying course end to end', 'Write a 150-word text and self-check against the rubric'], tasksAr: ['أعد اختبار تحديد المستوى وقارن التقدير', 'خلّص دورة بتشهد من أول لآخر', 'اكتب ١٥٠ كلمة وراجع بنفسك على المعايير'] },
];
