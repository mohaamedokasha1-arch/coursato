import type { BlogPost } from '@/lib/types';

/**
 * Original blog content written for COURSENO.
 * These are real articles — not filler — each tied to a practice page.
 */
export const blogPosts: (BlogPost & { bodyAr: string })[] = [
  {
    id: 'post-1',
    slug: 'why-your-english-stops-at-the-same-place',
    title: 'Why Your English Stops at the Same Place Every Time',
    titleAr: 'ليه إنجليزيك بيقف في نفس المكان كل مرة؟',
    excerpt: 'If you have started English five times and stalled at the same point, the problem is almost never motivation. It is the missing bridge between understanding and producing.',
    excerptAr: 'لو بدأت إنجليزي خمس مرات ووقفت في نفس النقطة، المشكلة مش الحماس. المشكلة الجسر الناقص بين الفهم والإنتاج.',
    body: `Most learners who "plateau" at A2 or B1 are not lazy. They have a specific, predictable gap: they can read a rule, nod at it, and then freeze the moment they have to produce a sentence in real time.

**The gap is production, not knowledge.**

Here is the pattern. You study the present perfect. You do twenty multiple-choice questions and get eighteen right. You feel good. Then someone asks "Have you ever been to Alexandria?" and you answer "Yes, I go last year."

What happened? The knowledge is there. The *retrieval pathway* is not. Your brain stored the rule in the "recognise" folder and never moved it to the "produce under time pressure" folder.

**What actually moves you**

1. **Sentence-level output, daily.** Not paragraphs. Five sentences using one structure, said out loud, with a model to compare against. Our [grammar academy](/practice/grammar) gives you the model after the exercise, not before.

2. **Listening at your level, not above it.** If you understand 40% of a podcast, you are practising frustration, not English. Start with tracks where you understand 80–90%, then move up. The [listening lab](/practice/listening) labels every track by CEFR level for exactly this reason.

3. **Spaced review of words you actually met.** Twenty random words a week you never use are worth less than five words from a conversation you had. [Vocabulary review](/practice/vocabulary/review) schedules the words you mark, and nothing else.

**The uncomfortable part**

There is no trick. Moving from B1 to B2 takes roughly 100–200 hours of focused work. Anyone promising you fluency in thirty days is selling something. What you *can* do is make sure every one of those hours involves producing English, not just consuming it.

Start today with one lesson. Not five. One.`,
    bodyAr: `معظم الناس اللي بيقفوا عند A2 أو B1 مش كسولين. عندهم فجوة واحدة متوقعة: بيقدروا يقرأوا القاعدة ويهزوا دماغهم، وبعدين بيتجمدوا لحظة ما لازم يعملوا جملة في الوقت الحقيقي.

**الفجوة هي الإنتاج، مش المعرفة**

خد مثال: بتدرس المضارع التام. بتحل عشرين سؤال اختيار من متعدد وتاخد تمنتعشر صح. حاسس إنك فاهم. بعدها حد بيسألك «هل رحت إسكندرية قبل كده؟» فتجاوب «Yes, I go last year».

حصل إيه؟ المعرفة موجودة. لكن *مسار الاسترجاع* مش موجود. دماغك خزنت القاعدة في تنضيدة «التعرف» وعمرها ما نقلتها لتنضيدة «الإنتاج تحت ضغط الوقت».

**اللي بينقلك فعلًا**

١. **إنتاج على مستوى الجملة يوميًا.** مش فقرات. خمس جمل ببناء واحد، تتقال بصوت عالي، ومعاك نموذج تقارن بيه. صفحة الجرامر عندنا بتديك النموذج بعد التمرين مش قبله.

٢. **استماع في مستواك، مش فوقه.** لو بتفهم ٤٠٪ من بودكاست، إنت بتتدرب على الإحباط مش على الإنجليزي. ابدأ بتراكات بتفهم منها ٨٠–٩٠٪، وبعدين اطلع. مختبر الاستماع عندنا معلّم كل تراك بمستواه لده بالظبط.

٣. **مراجعة متباعدة لكلمات قابلتها فعلًا.** عشرين كلمة عشوائية في الأسبوع وعمرك ما استخدمتهم قيمتهم أقل من خمس كلمات من محادثة حقيقية. مراجعة المفردات بتجدول الكلمات اللي إنت معلّمها، ومش حاجة تانية.

**الجزء المزعج**

مفيش حيلة سحرية. الانتقال من B1 لـ B2 بياخد تقريبًا ١٠٠–٢٠٠ ساعة شغل مركز. أي حد بيوعدك بطلاقة في تلاتين يوم بيبيعك حاجة. اللي *تقدر* تعمله إنك تتأكد إن كل ساعة من دول فيها إنتاج إنجليزي، مش استهلاك بس.

ابدأ النهارده بدرس واحد. مش خمسة. واحد.`,
    topic: 'Learning strategy',
    author: 'COURSENO Curriculum Team',
    readMinutes: 5,
    publishedAt: '2025-11-02T09:00:00.000Z',
  },
  {
    id: 'post-2',
    slug: 'present-perfect-explained-for-arabic-speakers',
    title: 'Present Perfect, Explained for Arabic Speakers',
    titleAr: 'المضارع التام مشروح للمتحدثين بالعربية',
    excerpt: 'Arabic has a perfect tense. English has a present perfect. They look similar and behave completely differently. Here is the map.',
    excerptAr: 'العربي فيه زمن تام. والإنجليزي فيه present perfect. الشكل قريب لكن السلوك مختلف تمامًا. دي الخريطة.',
    body: `The single most common error Arabic speakers make in English is choosing the past simple where English needs the present perfect.

**Why it happens**

In Arabic, "ذهبت" (I went) can cover both a finished past action and a life experience. English splits that into two tenses with different jobs:

- **Past simple:** finished, specific time. *I went to Alexandria last summer.*
- **Present perfect:** experience or result now, no specific time. *I have been to Alexandria.*

If you say a specific time — *last summer, yesterday, in 2019* — English forces past simple. Always. "I have been there last summer" is not a stylistic choice; it is ungrammatical.

**The three jobs of present perfect**

1. **Experience:** *Have you ever eaten koshari?* → The time does not matter. The experience does.
2. **Result now:** *I have lost my key.* → The consequence is present: I cannot open the door.
3. **Unfinished time:** *I have lived here for five years.* → I still live here.

**The test that works**

Ask yourself: *Can I add a specific time?*

- *I saw that film* → yes, *yesterday*. Past simple.
- *I have seen that film* → can't add *yesterday*. Experience. Present perfect.

**Practise it properly**

Our [present perfect lesson](/practice/grammar/present-perfect) has the full rule set, ten common mistakes with corrections, and a fourteen-question exercise with Arabic explanations for every answer.

**One more trap**

*Since* and *for* are not interchangeable. *For* + duration: *for three years*. *Since* + starting point: *since 2020*. Arabic "منذ" maps to both, which is why the error persists.

Read the rule, then produce five sentences about your own life. That is the only way it sticks.`,
    bodyAr: `أكتر غلطة شائعة عند المتحدثين بالعربية في الإنجليزي هي اختيار الماضي البسيط في مكان المفروض فيه present perfect.

**ليه بيحصل؟**

في العربي «ذهبت» بتغطي حاجتين: فعل ماضي خلص، وخبرة حياتية. الإنجليزي بيفصلهم لزمنين بوظايف مختلفة:

- **الماضي البسيط:** خلص ووقته محدد. *I went to Alexandria last summer.*
- **المضارع التام:** خبرة أو نتيجة الآن، بدون وقت محدد. *I have been to Alexandria.*

لو ذكرت وقت محدد — *last summer* أو *yesterday* أو *in 2019* — الإنجليزي بيفرض الماضي البسيط. دايمًا. «I have been there last summer» مش اختيار أسلوبي، دي جملة غلط نحويًا.

**التلات وظايف للمضارع التام**

١. **الخبرة:** *Have you ever eaten koshari?* → الوقت مش مهم. الخبرة هي المهمة.

٢. **النتيجة الآن:** *I have lost my key.* → النتيجة في الحاضر: مش قادر أفتح الباب.

٣. **وقت لسه مخلصش:** *I have lived here for five years.* → لسه ساكن هنا.

**الاختبار اللي بيشتغل**

اسأل نفسك: *أقدر أضيف وقت محدد؟*

- *I saw that film* → أيوه، *yesterday*. ماضي بسيط.
- *I have seen that film* → مش هينفع تضيف *yesterday*. خبرة. مضارع تام.

**تدرب صح**

درس المضارع التام عندنا فيه القواعد كاملة، وعشر أخطاء شائعة بتصحيحاتها، وتمارين بـ ١٤ سؤال بشرح عربي لكل إجابة.

**فخ تاني**

*since* و *for* مابيتبدلوش. *For* + مدة: *for three years*. *Since* + نقطة بداية: *since 2020*. العربي «منذ» بتغطي الاتنين، وعشان كده الغلط بيفضل.

اقرأ القاعدة، وبعدين اكتب خمس جمل عن حياتك. ده الطريقة الوحيدة اللي بتثبت.`,
    topic: 'Grammar',
    author: 'Nour Hassan',
    readMinutes: 6,
    publishedAt: '2025-11-10T09:00:00.000Z',
  },
  {
    id: 'post-3',
    slug: 'how-to-answer-tell-me-about-yourself',
    title: 'How to Answer "Tell Me About Yourself" Without Reciting Your CV',
    titleAr: 'إزاي تجاوب على «احكيلي عن نفسك» من غير ما تقرا الـ CV؟',
    excerpt: 'The most-asked interview question in English is also the most wasted. Here is a four-part structure that works for any role, plus the English you need to say it.',
    excerptAr: 'أشهر سؤال مقابلة بالإنجليزي هو أكتر سؤال بيتضيع. دي بنية من أربع أجزاء بتشتغل مع أي وظيفة، ومعاها الإنجليزي اللي تحتاجه.',
    body: `Most candidates answer this question chronologically: "I graduated in 2018, then I worked at a company for two years, then…" The interviewer has your CV. They are not asking for the timeline. They are asking: *why should I keep listening?*

**The four-part answer (about 90 seconds)**

1. **Present** — what you do now, in one sentence.
   *I'm a front-end developer at a small fintech company in Alexandria.*
2. **Proof** — one concrete achievement with a number.
   *Last year I rebuilt our onboarding flow and reduced drop-off by about 30%.*
3. **Bridge** — why this role, specifically.
   *I want to work on a product with more complex state, which is what your team does.*
4. **Direction** — what you want to grow into.
   *Over the next couple of years I want to move toward architecture, and I'd like to do that somewhere with strong code review culture.*

**The English you actually need**

Interview English is full of soft verbs and hedging:
- *I was responsible for…* (weak) → *I led…* / *I rebuilt…* / *I reduced…* (strong)
- *I helped with…* → say what you personally owned.
- Use *would* for hypotheticals: *I would like to…*, *I'd be interested in…*
- Use present perfect for career span: *I've been working in front-end for four years.*

**What not to do**

- Don't start with "I am a hardworking person." Every candidate says it, so it carries no information.
- Don't recite dates. "2018 to 2020" tells them nothing about your ability.
- Don't memorize a script word for word. Memorized English sounds memorized. Know the four beats; improvise the words.

**Practise out loud**

Our [Interview English course](/courses/english-for-job-interviews) has a full branching mock interview, a cover letter workshop, and STAR story templates. The [job interview conversation](/practice/conversation/job-interview) lets you rehearse the actual exchange with coaching feedback on every answer you pick.

Record yourself answering. Listen back once. You will hear exactly what to cut.`,
    bodyAr: `معظم المرشحين بيجاوبوا على السؤال ده بالترتيب الزمني: «اتخرجت ٢٠١٨، بعدين اشتغلت في شركة سنتين، بعدين…» المحاوِر معاه الـ CV. هو مش بيسأل عن الخط الزمني. هو بيسأل: *ليه أكمل أسمعك؟*

**إجابة من أربع أجزاء (حوالي ٩٠ ثانية)**

١. **الحاضر** — بتعمل إيه دلوقتي، في جملة واحدة.
   *I'm a front-end developer at a small fintech company in Alexandria.*

٢. **الدليل** — إنجاز واحد ملموس برقم.
   *Last year I rebuilt our onboarding flow and reduced drop-off by about 30%.*

٣. **الجسر** — ليه الوظيفة دي بالتحديد.
   *I want to work on a product with more complex state, which is what your team does.*

٤. **الاتجاه** — عايز تكبر في إيه.
   *Over the next couple of years I want to move toward architecture, and I'd like to do that somewhere with strong code review culture.*

**الإنجليزي اللي محتاجه فعلًا**

إنجليزي المقابلات مليان أفعال خفيفة وهوامش أمان:
- *I was responsible for…* (ضعيف) → *I led…* / *I rebuilt…* / *I reduced…* (قوي)
- *I helped with…* → قول إنت شخصيًا كنت مسؤول عن إيه.
- استخدم *would* للافتراضات: *I would like to…*، *I'd be interested in…*
- استخدم المضارع التام للمسافة الزمنية في حياتك المهنية: *I've been working in front-end for four years.*

**اللي ميتعملش**

- متبدأش بـ «I am a hardworking person». كل المرشحين بيقولوها، فمفيش فيها معلومة.
- متسردش التواريخ. «2018 to 2020» مابتقولش حاجة عن قدرتك.
- متحفظش سكربت كلمة بكلمة. الإنجليزي المحفوظ بيبان محفوظ. اعرف الإيقاعات الأربعة، وارتجل الكلمات.

**اتدرب بصوت عالي**

كورس المقابلات عندنا فيه محاكاة كاملة بمحاور حقيقي، وورشة خطاب تقديم، وقوالب قصص STAR. محادثة المقابلة بتخليك تمر عمليًا على تبادل حقيقي مع تغذية راجعة على كل إجابة تختارها.

سجّل نفسك وإنت بتجاوب. اسمع مرة واحدة. هتسمع بالظبط إيه اللي تشيله.`,
    topic: 'Career English',
    author: 'COURSENO Career Team',
    readMinutes: 7,
    publishedAt: '2025-11-18T09:00:00.000Z',
  },
  {
    id: 'post-4',
    slug: 'arabic-english-common-mistakes',
    title: 'Ten English Mistakes Arabic Speakers Make (and Why)',
    titleAr: 'عشر أخطاء إنجليزي بيرتكبها المتحدثون بالعربية (وليه)',
    excerpt: 'Each of these errors has a clear cause in Arabic grammar. Understanding the cause is faster than memorising the correction.',
    excerptAr: 'كل خطأ من دول له سبب واضح في قواعد العربي. فهم السبب أسرع من حفظ التصحيح.',
    body: `**1. "I am agree"**
Arabic: أنا موافق (I am agreeing/agreeing-person). English uses *agree* as a verb: *I agree*.

**2. "He is teacher"**
Arabic has no indefinite article. English needs one: *He is a teacher*. Definite plural and abstract nouns are different: *Teachers are important*, *Honesty matters*.

**3. "I have 25 years"**
Arabic: عندي ٢٥ سنة. English uses *be*: *I am 25 years old*.

**4. "The people is"**
*People* is plural in English even though it looks singular: *People are*.

**5. "I am living here since 2019"**
*Since* requires perfect aspect: *I have lived here since 2019* or *I have been living here since 2019*.

**6. "Discuss about"**
*Discuss* is transitive: *discuss the plan*, not *discuss about the plan*. (But *talk about* is correct.)

**7. "Explain me"**
English needs *to*: *Explain it to me*. *Tell me* works without it because *tell* takes two objects directly.

**8. "I didn't went"**
After *did*, the verb is bare: *I didn't go*. The tense is already on *did*.

**9. "Informations / advices / furnitures"**
Uncountable nouns in English: *information, advice, furniture, luggage, news, homework*. To count them: *a piece of information*.

**10. "Very good" for everything**
Arabic has rich intensifiers: ممتاز، رائع، حلو جدًا. English "very good" flattens them. Use *excellent, outstanding, brilliant, solid, impressive* — each with a slightly different register.

**The pattern**

Nine of the ten come from transferring a rule that is correct in Arabic into English, where the rule differs. That is not a knowledge gap — it is an interference pattern. Naming it makes it visible, and visible errors are fixable.

Our [grammar academy](/practice/grammar) groups mistakes exactly this way on every topic page.`,
    bodyAr: `**١. «I am agree»**

العربي: أنا موافق. الإنجليزي بيستخدم *agree* كفعل: *I agree*.

**٢. «He is teacher»**

العربي مافيهوش أداة نكرة. الإنجليزي محتاج واحدة: *He is a teacher*. الجمع المعرّف والمفعول المطلق مختلفين: *Teachers are important*، *Honesty matters*.

**٣. «I have 25 years»**

العربي: عندي ٢٥ سنة. الإنجليزي بيستخدم *be*: *I am 25 years old*.

**٤. «The people is»**

*People* جمع في الإنجليزي رغم إن شكلها مفرد: *People are*.

**٥. «I am living here since 2019»**

*since* بتحتاج صيغة تامة: *I have lived here since 2019* أو *I have been living here since 2019*.

**٦. «Discuss about»**

*discuss* فعل متعدٍ مباشر: *discuss the plan*، مش *discuss about the plan*. لكن *talk about* صح.

**٧. «Explain me»**

الإنجليزي محتاج *to*: *Explain it to me*. *Tell me* بتشتغل بدونها لأن *tell* بتاخد مفعولين مباشرة.

**٨. «I didn't went»**

بعد *did* الفعل بيبقى مجرد: *I didn't go*. الزمن متحمّل على *did*.

**٩. «Informations / advices / furnitures»**

أسماء غير معدودة: *information, advice, furniture, luggage, news, homework*. تعدّها بـ: *a piece of information*.

**١٠. «Very good» لكل حاجة**

العربي فيه مكثفات غنية: ممتاز، رائع، حلو جدًا. «very good» في الإنجليزي بتسطحهم. استخدم *excellent, outstanding, brilliant, solid, impressive* — كل واحدة بمستوى مختلف شوية.

**النمط**

تسعة من العشرة جايين من نقل قاعدة صح في العربي للإنجليزي، حيث القاعدة مختلفة. دي مش فجوة معرفة — ده نمط تداخل. تسميته بتخليه مرئي، والأخطاء المرئية بتتصلح.

صفحات الجرامر عندنا بتجمع الأخطاء بالطريقة دي بالظبط في كل موضوع.`,
    topic: 'Grammar',
    author: 'COURSENO Curriculum Team',
    readMinutes: 6,
    publishedAt: '2025-11-24T09:00:00.000Z',
  },
  {
    id: 'post-5',
    slug: 'how-kids-learn-words-that-stick',
    title: 'How Kids Learn Words That Actually Stick',
    titleAr: 'إزاي الأطفال بيتعلموا كلمات بتفضل في دماغهم؟',
    excerpt: 'Flashcards are not evil, but they are not how a seven-year-old builds a vocabulary. Movement, story and repetition in context do the work.',
    excerptAr: 'الفلاش كاردز مش وحشة، بس مش هي اللي بتبني مفردات طفل سبع سنين. الحركة والقصة والتكرار في سياق هم اللي بيعملوا الشغل.',
    body: `A child who "learns" twenty words from a flashcard app on Monday will typically recall four of them on Friday. That is not a failure of the child. It is how isolated item memory works.

**What children actually need**

1. **Words attached to an image, a sound and an action.** When Coco says *jump* and the child jumps, the word is stored with motor memory. That retrieval pathway is much more durable than a picture alone.

2. **Repetition in different contexts.** The same word needs to appear in a word card, a listening line, a sentence-building exercise and a game. Our [kids units](/kids) build each unit exactly this way: discover, listen, speak, write, quiz.

3. **Short, frequent sessions.** Ten minutes a day beats sixty minutes on Saturday, reliably. The [parent dashboard](/parent) helps you set a realistic weekly goal — we suggest something your child can actually finish.

4. **Celebration, not pressure.** Stars and badges are not bribery; they are feedback. But a child who is punished for missing a day learns to associate English with stress.

**What to avoid**

- Screens with 40 words at once. Working memory holds about four new items comfortably.
- Testing a child on words they have seen once.
- Silent reading for a five-year-old who cannot decode yet.

**How to help at home**

Ask *"What is Coco teaching you this week?"* rather than *"Did you study?"* The first invites a story; the second invites a yes.

Play one [game](/kids/games) together. Fifteen minutes. Then stop while it is still fun.

**A note on honesty**

We do not claim our games will make your child bilingual. We claim they will teach specific words, in a safe, ad-free environment, with real progress you can see. That is a smaller promise, and we can keep it.`,
    bodyAr: `الطفل اللي «اتعلم» عشرين كلمة من تطبيق فلاش كاردز يوم الاتنين، عادةً هيفتكر أربعة منهم يوم الجمعة. ده مش فشل من الطفل. ده طبيعة الذاكرة المعزولة للأشياء.

**اللي الأطفال محتاجينه فعلًا**

١. **كلمات مربوطة بصورة وصوت وحركة.** لما كوكو تقول *jump* والطفل ينط، الكلمة بتتخزن مع الذاكرة الحركية. مسار الاسترجاع ده أقوى بكتير من صورة لوحدها.

٢. **تكرار في سياقات مختلفة.** نفس الكلمة لازم تظهر في كارت كلمة، وسطر استماع، وتمرين بناء جملة، ولعبة. وحدات الأطفال عندنا مبنية بالظبط كده: اكتشف، اسمع، اتكلم، اكتب، كويز.

٣. **جلسات قصيرة ومتكررة.** عشر دقايق في اليوم بتغلب ستين دقيقة يوم السبت، بثبات. لوحة ولي الأمر بتساعدك تحدد هدف أسبوعي واقعي — بنقترح حاجة طفلك يقدر يخلصها فعلًا.

٤. **احتفال، مش ضغط.** النجوم والأوسمة مش رشوة؛ دي تغذية راجعة. لكن الطفل اللي بيتعاقب على يوم ناقص بيتعلم إن الإنجليزي = توتر.

**اللي نتجنبه**

- شاشات فيها ٤٠ كلمة مرة واحدة. الذاكرة العاملة بتشيل حوالي أربع عناصر جديدة مرتاحة.
- اختبار طفل على كلمات شافها مرة.
- القراءة الصامتة لطفل خمس سنين لسه مابيفكش الحروف.

**إزاي تساعد في البيت**

اسأل *«كوكو بتعلمك إيه الأسبوع ده؟»* بدل *«ذاكرت؟»* الأولى بتفتح حكاية؛ التانية بتفتح «أيوه».

العب لعبة واحدة معاه. ربع ساعة. وبعدين وقّف وهي لسه ممتعة.

**ملاحظة صدق**

إحنا مابنقولش إن ألعابنا هتخلي طفلك ثنائي اللغة. بنقول إنها هتعلمه كلمات محددة، في بيئة آمنة بدون إعلانات، بتقدم حقيقي تقدر تشوفه. ده وعد أصغر، ونقدر نحققه.`,
    topic: 'Kids',
    author: 'Nour Hassan',
    readMinutes: 5,
    publishedAt: '2025-11-28T09:00:00.000Z',
  },
  {
    id: 'post-6',
    slug: 'honest-ai-language-learning',
    title: 'What AI Cannot Do for Your English (Yet)',
    titleAr: 'اللي الذكاء الاصطناعي مش قادر يعمله لإنجليزيك (لسه)',
    excerpt: 'You can now generate unlimited English text in one second. That does not mean you can speak it. Here is the honest boundary.',
    excerptAr: 'تقدر تعمل نص إنجليزي غير محدود في ثانية. ده مش معناه إنك تقدر تتكلمه. دي الحدود الصادقة.',
    body: `This article is not anti-AI. It is anti-nonsense. There are three things AI does well for language learners and three it cannot honestly claim.

**What it does well**

1. **Generating examples on demand.** "Give me five sentences using *would rather*" — instant and usually correct.
2. **Explaining a rule in simpler words.** Useful when a grammar explanation is denser than your level.
3. **Translating for comprehension.** Quick and mostly adequate for gist.

**What it cannot do honestly**

1. **Grade your pronunciation.** Automated pronunciation scores require a dedicated acoustic model and even then correlate weakly with intelligibility. A chatbot that says "your pronunciation is 87%" is guessing, and the guess is usually based on the transcript it received, not the audio.

2. **Judge whether your essay is good.** It can check grammar and structure. It cannot know whether your argument is original, whether your claim is supported, or whether your examples are true. Those are the parts that matter in academic writing.

3. **Replace real-time speaking pressure.** Typing to a bot is not speaking to a person. The cognitive load is completely different — no time limit, no eye contact, no risk of embarrassment.

**What COURSENO does instead**

- Pronunciation: real model audio from your browser, syllable breakdowns, IPA, and a self-assessment rubric. We tell you it is not scored.
- Writing: a transparent rule-based report — word count, sentence length, capitals, punctuation, required phrases. It says on the page that it measures structure, not ideas.
- Speaking: branching conversation simulations with scripted coaching feedback. Not AI, but not fake either — the feedback was written by curriculum designers, and it is honest about being scripted.

**The bottom line**

AI is a useful study tool. It is not a teacher, not an examiner, and definitely not a pronunciation coach. Any product that tells you otherwise is selling you a certificate for a skill you have not demonstrated.

We would rather ship a smaller feature and describe it accurately. [See how our writing feedback works](/practice/writing).`,
    bodyAr: `المقال ده مش ضد الذكاء الاصطناعي. هو ضد الكلام الفاضي. في تلات حاجات الـ AI بيعملها كويس للمتعلمين وتلاتة مابيقدرش يدّعيها بصدق.

**اللي بيعمله كويس**

١. **توليد أمثلة عند الطلب.** «اعمل خمس جمل فيها *would rather*» — فوري وغالبًا صح.

٢. **شرح قاعدة بكلمات أبسط.** مفيد لما الشرح أكثف من مستواك.

٣. **الترجمة للفهم.** سريعة ومقبولة للفكرة العامة.

**اللي مابيقدرش يعمله بصدق**

١. **تقييم نطقك.** تقييم النطق الآلي محتاج موديل صوتي متخصص، وحتى بعد كده الارتباط بالوضوح ضعيف. شات بوت بيقول «نطقك ٨٧٪» بيخمّن، والتخمين عادةً مبني على النص اللي استلمه، مش على الصوت.

٢. **الحكم إن مقالك كويس.** ممكن يتشيك على الجرامر والبناء. مابيعرفش إذا كانت حجتك أصيلة، أو ادعاءك مدعوم، أو أمثلتك حقيقية. ودي الأجزاء المهمة في الكتابة الأكاديمية.

٣. **تعويض ضغط الكلام في الوقت الحقيقي.** الكتابة لبوت مش كلام مع إنسان. الحمل الذهني مختلف تمامًا — مفيش وقت، مفيش تواصل بصري، مفيش إحراج.

**كورسينو بتعمل إيه بدل كده**

- **النطق:** صوت نموذجي حقيقي من متصفحك، تقسيم مقاطع، IPA، وقائمة تقييم ذاتي. بنقولك صراحة إنه مش مصحّح.
- **الكتابة:** تقرير شفاف بالقواعد — عدد الكلمات، طول الجمل، الكابيتال، الترقيم، العبارات المطلوبة. مكتوب في الصفحة إنه بيقيس البناء مش الأفكار.
- **المحادثة:** محاكاة محادثات متفرعة بتغذية راجعة مكتوبة. مش AI، بس مش وهمي كمان — التغذية كتبها مصممو منهج، وهي صادقة إنها سيناريو.

**الخلاصة**

الـ AI أداة دراسة مفيدة. بس مش مدرّس، ولا مصحّح، ولا أكيد مدرب نطق. أي منتج بيقول غير كده بيبيعلك شهادة لمهارة ماعرضتهاش.

إحنا بنفضل نطلع ميزة أصغر ووصفها بدقة.`,
    topic: 'Learning strategy',
    author: 'COURSENO Curriculum Team',
    readMinutes: 6,
    publishedAt: '2025-12-02T09:00:00.000Z',
  },
];

export const blogBySlug = Object.fromEntries(blogPosts.map((p) => [p.slug, p]));
