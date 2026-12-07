import type { WritingTask } from '@/lib/types';

export type FeedbackItem = { level: 'good' | 'warn' | 'bad' | 'info'; title: string; titleAr: string; detail: string; detailAr: string };

export type WritingAnalysis = {
  words: number;
  sentences: number;
  paragraphs: number;
  avgSentenceLength: number;
  uniqueWordRatio: number;
  score: number;
  items: FeedbackItem[];
  nextSteps: string[];
  nextStepsAr: string[];
};

/**
 * Rule-based writing feedback. This is intentionally transparent:
 * it checks countable, verifiable properties (length, structure,
 * capitalisation, required phrases, repeated words) and never claims to
 * understand meaning the way a language model would.
 */
export function analyseWriting(text: string, task: WritingTask): WritingAnalysis {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter((w) => /[a-zA-Z\u0600-\u06FF]/.test(w)) : [];
  const rawSentences = trimmed.split(/(?<=[.!?؟])\s+/).filter((s) => s.trim().length > 0);
  const sentences = rawSentences.length;
  const paragraphs = trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length;
  const avgSentenceLength = sentences ? Math.round((words.length / sentences) * 10) / 10 : 0;
  const lower = words.map((w) => w.toLowerCase().replace(/[^a-z\u0600-\u06FF']/g, ''));
  const uniqueWords = new Set(lower.filter(Boolean));
  const uniqueWordRatio = words.length ? Math.round((uniqueWords.size / words.length) * 100) : 0;

  const items: FeedbackItem[] = [];
  let score = 0;
  const maxScore = 100;

  // 1. Length
  if (words.length === 0) {
    items.push({ level: 'bad', title: 'Nothing written yet', titleAr: 'لسه مفيش كتابة', detail: 'Write at least a few sentences before checking.', detailAr: 'اكتب على الأقل كام جملة قبل التحقق.' });
  } else if (words.length < task.minWords) {
    items.push({
      level: 'warn',
      title: `Too short — ${words.length} / ${task.minWords} words`,
      titleAr: `قصير — ${words.length} / ${task.minWords} كلمة`,
      detail: 'Add more detail. Each paragraph needs at least one supporting example.',
      detailAr: 'ضيف تفاصيل. كل فقرة محتاجة مثال داعم.',
    });
    score += 8;
  } else if (words.length > task.maxWords) {
    items.push({
      level: 'warn',
      title: `Too long — ${words.length} / ${task.maxWords} words`,
      titleAr: `طويل — ${words.length} / ${task.maxWords} كلمة`,
      detail: 'Cut repetition. In professional writing, tighter is stronger.',
      detailAr: 'شيل التكرار. في الكتابة المهنية الاختصار أقوى.',
    });
    score += 14;
  } else {
    items.push({ level: 'good', title: `Length is right (${words.length} words)`, titleAr: `الطول مناسب (${words.length} كلمة)`, detail: 'Within the expected range for this task.', detailAr: 'داخل النطاق المتوقع للمهمة دي.' });
    score += 20;
  }

  // 2. Sentences / capitalisation
  if (sentences > 0) {
    const capitalised = rawSentences.filter((s) => /^[A-Z\u0600-\u06FF"“']/.test(s.trim())).length;
    const ratio = Math.round((capitalised / sentences) * 100);
    if (ratio >= 90) {
      items.push({ level: 'good', title: 'Sentences start with capital letters', titleAr: 'الجمل بتبدأ بحروف كابيتال', detail: `${capitalised}/${sentences} sentences capitalised.`, detailAr: `${capitalised}/${sentences} جملة بكابيتال.` });
      score += 12;
    } else {
      items.push({ level: 'warn', title: 'Check sentence capitals', titleAr: 'راجع الحروف الكابيتال', detail: `${capitalised}/${sentences} sentences start with a capital letter.`, detailAr: `${capitalised}/${sentences} جملة بس بتبدأ بحرف كابيتال.` });
      score += 4;
    }
    const ending = trimmed.match(/[.!?"”]$/);
    if (ending) {
      items.push({ level: 'good', title: 'End punctuation present', titleAr: 'علامات الترقيم في النهاية موجودة', detail: 'The text ends with proper punctuation.', detailAr: 'النص بينتهي بترقيم صحيح.' });
      score += 6;
    } else {
      items.push({ level: 'warn', title: 'Missing final punctuation', titleAr: 'ناقص ترقيم في النهاية', detail: 'End your final sentence with a full stop.', detailAr: 'خلي آخر جملة بنقطة.' });
    }
  }

  // 3. Structure by task type
  const needsParagraphs = ['paragraph', 'essay', 'report', 'cover-letter', 'academic', 'professional', 'cv'].includes(task.type);
  if (needsParagraphs) {
    if (paragraphs >= 2) {
      items.push({ level: 'good', title: `${paragraphs} paragraphs`, titleAr: `${paragraphs} فقرة`, detail: 'Clear visual structure makes writing easier to read.', detailAr: 'التنظيم البصري بيخلي الكتابة أسهل في القراءة.' });
      score += 12;
    } else {
      items.push({ level: 'warn', title: 'Add paragraph breaks', titleAr: 'ضيف فواصل فقرات', detail: 'Separate ideas with a blank line.', detailAr: 'افصل الأفكار بسطر فاضي.' });
      score += 3;
    }
  }

  // 4. Required keywords
  if (task.requiredKeywords?.length) {
    const missing = task.requiredKeywords.filter((k) => !trimmed.toLowerCase().includes(k.toLowerCase()));
    if (missing.length === 0) {
      items.push({ level: 'good', title: 'All required phrases present', titleAr: 'كل العبارات المطلوبة موجودة', detail: task.requiredKeywords.join(' · '), detailAr: task.requiredKeywords.join(' · ') });
      score += 15;
    } else {
      items.push({ level: 'warn', title: 'Missing required language', titleAr: 'ناقص لغة مطلوبة', detail: `Include: ${missing.join(', ')}`, detailAr: `ضيف: ${missing.join(', ')}` });
      score += 5;
    }
  }

  // 5. Sentence variety
  if (sentences >= 3) {
    if (avgSentenceLength < 6) {
      items.push({ level: 'warn', title: 'Very short sentences', titleAr: 'جمل قصيرة جدًا', detail: 'Join some ideas with because, although, and, or which.', detailAr: 'اربط أفكار بـ because أو although أو which.' });
      score += 6;
    } else if (avgSentenceLength > 34) {
      items.push({ level: 'warn', title: 'Very long sentences', titleAr: 'جمل طويلة جدًا', detail: 'Split sentences over ~30 words.', detailAr: 'قسم الجمل اللي فوق ٣٠ كلمة.' });
      score += 6;
    } else {
      items.push({ level: 'good', title: `Good sentence length (${avgSentenceLength} words avg)`, titleAr: `طول جمل مناسب (متوسط ${avgSentenceLength} كلمة)`, detail: 'Readable rhythm.', detailAr: 'إيقاع مقروء.' });
      score += 10;
    }
  }

  // 6. Vocabulary variety
  if (words.length > 20) {
    if (uniqueWordRatio >= 55) {
      items.push({ level: 'good', title: 'Good word variety', titleAr: 'تنوع جيد في الكلمات', detail: `${uniqueWordRatio}% unique words.`, detailAr: `${uniqueWordRatio}% كلمات مختلفة.` });
      score += 10;
    } else {
      items.push({ level: 'info', title: 'Some repetition', titleAr: 'فيه تكرار', detail: `${uniqueWordRatio}% unique words — try synonyms from the word bank.`, detailAr: `${uniqueWordRatio}% كلمات مختلفة — جرّب مرادفات من بنك الكلمات.` });
      score += 4;
    }
  }

  // 7. Task-specific requested content
  const promptChecks: Record<string, { regex: RegExp; title: string; titleAr: string; detail: string; detailAr: string }[]> = {
    'email-formal': [
      { regex: /subject\s*:/i, title: 'Subject line', titleAr: 'سطر الموضوع', detail: 'Formal emails need a clear subject.', detailAr: 'الإيميل الرسمي محتاج موضوع واضح.' },
      { regex: /dear\s+\w+/i, title: 'Formal greeting', titleAr: 'تحية رسمية', detail: 'Start with “Dear …”', detailAr: 'ابدأ بـ Dear.' },
    ],
    'email-informal': [{ regex: /(hey|hi|hello)/i, title: 'Friendly opening', titleAr: 'افتتاحية ودية', detail: 'Informal messages can open with Hi/Hey.', detailAr: 'الرسالة غير الرسمية تبدأ بـ Hi/Hey.' }],
    'cover-letter': [{ regex: /dear\s+\w+/i, title: 'Greeting', titleAr: 'تحية', detail: 'Address the hiring manager.', detailAr: 'خاطب مدير التوظيف.' }],
    cv: [{ regex: /(experience|education|skills)/i, title: 'CV sections', titleAr: 'أقسام السيرة', detail: 'Use clear section headers.', detailAr: 'استخدم عناوين أقسام واضحة.' }],
  };
  const checks = promptChecks[task.type];
  if (checks) {
    for (const c of checks) {
      if (c.regex.test(trimmed)) {
        items.push({ level: 'good', title: c.title, titleAr: c.titleAr, detail: c.detail, detailAr: c.detailAr });
        score += 6;
      } else {
        items.push({ level: 'warn', title: `Missing: ${c.title}`, titleAr: `ناقص: ${c.titleAr}`, detail: c.detail, detailAr: c.detailAr });
      }
    }
  }

  // 8. checklist self-evaluation reminder (not auto-scored)
  items.push({
    level: 'info',
    title: 'Now check against the checklist yourself',
    titleAr: 'راجع بنفسك على قائمة التحقق',
    detail: 'This checker measures structure and language patterns, not ideas. Read your own work aloud once.',
    detailAr: 'الأداة دي بتقيس التنظيم والأنماط اللغوية مش الأفكار. اقرأ شغلك بصوت عالي مرة.',
  });

  const finalScore = Math.min(maxScore, score);

  return {
    words: words.length,
    sentences,
    paragraphs,
    avgSentenceLength,
    uniqueWordRatio,
    score: finalScore,
    items,
    nextSteps: [
      task.grammarFocus ? `Review the grammar focus: ${task.grammarFocus}.` : 'Read the model answer and compare sentence starts.',
      'Say each sentence aloud — unclear sentences are often unclear to your listener too.',
      'Compare with the model answer in the “Example” tab, then rewrite one paragraph.',
    ],
    nextStepsAr: [
      task.grammarFocus ? `راجع محور الجرامر: ${task.grammarFocus}.` : 'اقرأ الإجابة النموذجية وقارن بدايات الجمل.',
      'قول كل جملة بصوت عالي — الجملة اللي بتتلخبط فيها هتتلخبط في اللي يسمعها.',
      'قارن مع الإجابة النموذجية في تابة «مثال» واكتب فقرة تاني.',
    ],
  };
}
