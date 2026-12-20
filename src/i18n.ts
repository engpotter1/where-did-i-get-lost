export type Lang = 'ar' | 'en'
type Bi = { ar: string; en: string }

export const S: Record<string, Bi> = {
  'app.name': { ar: 'فين توهت؟', en: 'Where Did I Get Lost?' },
  'app.name.short': { ar: 'فين توهت؟', en: 'Lost?' },
  'app.tagline': { ar: 'مش بنجري ورا الدرجة. بنلاقي الخطوة اللي وقعت فيها.', en: 'We don\'t chase the grade. We find the step where it broke.' },
  'nav.samples': { ar: 'مسائل جاهزة', en: 'Samples' },
  'nav.how': { ar: 'بيشتغل إزاي', en: 'How it works' },
  'nav.settings': { ar: 'الإعدادات', en: 'Settings' },
  'nav.lang': { ar: 'English', en: 'العربية' },

  'intro.skip': { ar: 'تخطي', en: 'Skip' },
  'intro.enter': { ar: 'يلا بينا', en: 'Enter' },
  'intro.line1': { ar: 'كلنا بنحل غلط', en: 'Everyone solves it wrong' },
  'intro.line2': { ar: 'بس محدش بيقولنا فين بالظبط', en: 'Nobody tells you exactly where' },
  'intro.hint': { ar: 'اضغط في أي مكان للدخول', en: 'Tap anywhere to enter' },

  'hero.eyebrow': { ar: 'ConstructEd 2026 · Understand & Diagnose', en: 'ConstructEd 2026 · Understand & Diagnose' },
  'hero.title1': { ar: 'الصق مسألة محلولة.', en: 'Paste a solved problem.' },
  'hero.title2': { ar: 'نقولك إنت واقف فين.', en: 'We tell you where you\'re stuck.' },
  'hero.sub': {
    ar: 'مش هنحلّهالك. هنفكّها خطوة خطوة ونسألك سؤال صغير على كل خطوة: «الخطوة دي بتعمل إيه؟». أول خطوة متعرفش تجاوب عليها هي نقطة ضعفك بالتحديد، وهنشرحهالك هي بس في الهامش.',
    en: 'We won\'t solve it for you. We break it into steps and ask one short question per step: "What does this step do?" The first step you can\'t explain is your exact gap. We explain that one step only, in the margin.',
  },
  'hero.chip1': { ar: 'بدون API · شغال على جهازك', en: 'No API · runs on your device' },
  'hero.chip2': { ar: 'عربي وإنجليزي', en: 'Arabic & English' },
  'hero.chip3': { ar: 'مفيش حسابات ولا سيرفر', en: 'No accounts, no server' },
  'hero.cta': { ar: 'جرّب مسألة جاهزة', en: 'Try a sample problem' },
  'hero.cta2': { ar: 'إزاي بيشتغل؟', en: 'How does it work?' },

  'paste.title': { ar: 'مسألتك', en: 'Your problem' },
  'paste.label': { ar: 'الصق المسألة محلولة، أو ارفع ملف نصي', en: 'Paste the solved problem, or upload a text file' },
  'paste.placeholder': {
    ar: 'مثال:\nFind dy/dx for y = (3x² + 1)⁵\n\n1. The function is composite: outer u⁵, inner u = 3x² + 1\n2. dy/du = 5u⁴\n3. du/dx = 6x\n4. dy/dx = 5u⁴ · 6x = 30x(3x² + 1)⁴',
    en: 'Example:\nFind dy/dx for y = (3x² + 1)⁵\n\n1. The function is composite: outer u⁵, inner u = 3x² + 1\n2. dy/du = 5u⁴\n3. du/dx = 6x\n4. dy/dx = 5u⁴ · 6x = 30x(3x² + 1)⁴',
  },
  'paste.file': { ar: 'ارفع ملف', en: 'Upload file' },
  'paste.fileHint': { ar: '.txt · .md · .tex — لحد 200 كيلوبايت', en: '.txt · .md · .tex — up to 200 KB' },
  'paste.analyze': { ar: 'حلّل الخطوات', en: 'Break it into steps' },
  'paste.clear': { ar: 'امسح', en: 'Clear' },
  'paste.tooShort': { ar: 'محتاج على الأقل سطرين أو تلاتة من الحل عشان أقدر أفكك خطوات.', en: 'I need at least two or three lines of the solution to split it into steps.' },
  'paste.sampleTitle': { ar: 'أو اختار مسألة جاهزة', en: 'Or pick a ready problem' },
  'paste.loaded': { ar: 'اتحمّلت', en: 'Loaded' },
  'paste.imageNote': { ar: 'الصور مش بتتقري من غير مفتاح API — الصق النص أو ارفع ملف نصي.', en: 'Images can\'t be read without an API key — paste the text or upload a text file.' },

  'how.title': { ar: 'إزاي بيشتغل', en: 'How it works' },
  'how.sub': { ar: 'أربع خطوات، ومفيش فيهم أي «درجة».', en: 'Four steps. None of them is a score.' },
  'how.s1t': { ar: 'المسألة بتتفك خطوات', en: 'The problem splits into steps' },
  'how.s1d': { ar: 'المحرك بيقرا الحل ويقسّمه لخطوات، ويحدد كل خطوة بتعمل إيه.', en: 'The engine reads the solution, splits it into steps, and tags what each one does.' },
  'how.s2t': { ar: 'سؤال صغير على كل خطوة', en: 'One small question per step' },
  'how.s2d': { ar: '«الخطوة دي بتعمل إيه؟» اختيار من متعدد — مش مطلوب منك تحسب.', en: '"What does this step do?" Multiple choice — you don\'t compute anything.' },
  'how.s3t': { ar: 'أول خطوة تلخبطت فيها', en: 'The first step you miss' },
  'how.s3d': { ar: 'هي نقطة ضعفك. بنشرحهالك هي بس، بالعامية، في هامش جانب السطر.', en: 'That\'s your gap. We explain that one step only, in plain language, in the margin.' },
  'how.s4t': { ar: 'تمرين على نفس المهارة', en: 'A drill on the same skill' },
  'how.s4d': { ar: 'سؤال صغير على المهارة نفسها، مش على المسألة. عشان تتأكد إنها ركبت.', en: 'A small exercise on the skill itself, not the problem, so you know it stuck.' },

  'honesty.title': { ar: 'شفافية', en: 'Full disclosure' },
  'honesty.local': {
    ar: 'المحرك الأساسي محلي 100%: قواعد وكلمات مفتاحية وبنك مهارات جاهز. مش نموذج ذكاء اصطناعي، وبيشتغل من غير إنترنت ومن غير مفتاح ومن غير فلوس.',
    en: 'The core engine is 100% local: rules, keywords and a hand-written skill bank. It is not an AI model, and it runs offline with no key and no money.',
  },
  'honesty.curated': {
    ar: 'المسائل الجاهزة محلولة بإيدينا، وكل خطوة فيها متوسمة بمهارتها يدويًا — عشان الديمو يبان على حقيقته.',
    en: 'The sample problems are solved by hand, and every step is tagged with its skill manually — so the demo shows the real thing.',
  },
  'honesty.ai': {
    ar: 'لو حطيت مفتاح API اختياري (Gemini أو OpenAI-compatible) في الإعدادات، بيبقى التقسيم والشرح أدق، والمفتاح بيفضل في متصفحك بس.',
    en: 'If you add an optional API key (Gemini or OpenAI-compatible) in Settings, step-splitting and explanations get sharper. The key stays in your browser only.',
  },
  'honesty.privacy': {
    ar: 'مفيش سيرفر ومفيش قاعدة بيانات: كل حاجة — مسائلك، نتايجك، تاريخك — بتتحفظ في localStorage على جهازك، وبتتمسح من زرار واحد.',
    en: 'No server, no database: your problems, results and history live in localStorage on your device, and one button wipes them.',
  },

  'samples.title': { ar: 'مسائل جاهزة', en: 'Ready problems' },
  'samples.sub': { ar: 'خمس مسائل من كتب حقيقية: تفاضل، تكامل، فيزياء، كيمياء، وكود.', en: 'Five real textbook problems: calculus, integration, physics, chemistry and code.' },
  'samples.steps': { ar: 'خطوة', en: 'steps' },
  'samples.load': { ar: 'افتح المسألة', en: 'Open problem' },

  'history.title': { ar: 'آخر تشخيصاتك', en: 'Your recent diagnoses' },
  'history.empty': { ar: 'لسه مفيش. جرّب مسألة وهتلاقي هنا نقطة الضعف اللي طلعت.', en: 'Nothing yet. Run a problem and your gaps will show up here.' },
  'history.clear': { ar: 'امسح التاريخ', en: 'Clear history' },
  'history.weak': { ar: 'نقطة الضعف', en: 'Gap' },
  'history.allRight': { ar: 'كل الخطوات تمام', en: 'All steps clear' },

  'analyze.title': { ar: 'الخطوات اللي لقيتها', en: 'The steps I found' },
  'analyze.engine': { ar: 'المحرك', en: 'Engine' },
  'analyze.engineLocal': { ar: 'محلي (قواعد)', en: 'Local (rules)' },
  'analyze.engineAi': { ar: 'AI (مفتاحك)', en: 'AI (your key)' },
  'analyze.start': { ar: 'يلا نسأل', en: 'Start the questions' },
  'analyze.back': { ar: 'رجوع', en: 'Back' },
  'analyze.step': { ar: 'خطوة', en: 'Step' },
  'analyze.tag': { ar: 'المهارة', en: 'Skill' },
  'analyze.lowConf': { ar: 'متأكدش من المهارة', en: 'skill unsure' },
  'analyze.subject': { ar: 'المادة', en: 'Subject' },
  'analyze.warn1': {
    ar: 'المحرك المحلي مش عارف يفصل أكتر من خطوتين من النص ده. حط كل خطوة في سطر لوحده، أو استخدم مفتاح API.',
    en: 'The local engine could only find two steps here. Put each step on its own line, or use an API key.',
  },
  'analyze.warn2': {
    ar: 'المحرك المحلي مش متأكد من مهارة خطوة أو أكتر (معلّمة بـ ؟). الشرح ممكن يطلع عام.',
    en: 'The local engine is unsure about one or more skills (marked ?). Explanations may be generic.',
  },
  'analyze.aiFail': { ar: 'الـAI مردش، رجعت للمحرك المحلي.', en: 'The AI call failed, so I fell back to the local engine.' },

  'quiz.title': { ar: 'سؤال على كل خطوة', en: 'One question per step' },
  'quiz.progress': { ar: 'سؤال', en: 'Question' },
  'quiz.of': { ar: 'من', en: 'of' },
  'quiz.question': { ar: 'الخطوة دي بتعمل إيه؟', en: 'What does this step do?' },
  'quiz.idk': { ar: 'مش عارف', en: 'I don\'t know' },
  'quiz.correct': { ar: 'صح. الخطوة دي فعلًا', en: 'Right. This step does' },
  'quiz.wrong': { ar: 'لأ. الخطوة دي', en: 'Not quite. This step' },
  'quiz.next': { ar: 'الخطوة اللي بعدها', en: 'Next step' },
  'quiz.finish': { ar: 'شوف نتيجتك', en: 'See my result' },
  'quiz.marginEmpty': {
    ar: 'الهامش فاضي لحد ما نلاقي الخطوة اللي وقعت فيها. لو عرفت تجاوب على كل الخطوات، هيفضل فاضي — ودي أحلى نتيجة.',
    en: 'The margin stays empty until we find the step you missed. Answer them all and it stays empty — the best outcome.',
  },
  'quiz.marginTitle': { ar: 'ملاحظة على الهامش', en: 'Margin note' },
  'quiz.continue': { ar: 'كمّل باقي الخطوات', en: 'Keep going through the rest' },
  'quiz.stop': { ar: 'خلاص، وقف هنا', en: 'Stop here' },
  'quiz.answerIs': { ar: 'الإجابة الصح', en: 'Correct answer' },
  'quiz.yourAnswer': { ar: 'اختيارك', en: 'Your pick' },

  'result.title': { ar: 'لقيناك', en: 'Found it' },
  'result.weakness': { ar: 'نقطة ضعفك', en: 'Your gap' },
  'result.step': { ar: 'الخطوة', en: 'The step' },
  'result.explained': { ar: 'الشرح', en: 'The explanation' },
  'result.exercise': { ar: 'تمرين صغير على نفس المهارة', en: 'A small drill on the same skill' },
  'result.map': { ar: 'خريطة خطواتك', en: 'Your step map' },
  'result.again': { ar: 'أعد الأسئلة', en: 'Retake the questions' },
  'result.newProblem': { ar: 'مسألة جديدة', en: 'New problem' },
  'result.perfectTitle': { ar: 'كل الخطوات تمام', en: 'Every step is clear' },
  'result.perfectBody': {
    ar: 'جاوبت على كل خطوة صح. مفيش هامش أضيفه — جرّب مسألة أصعب أو شابتر تاني.',
    en: 'You explained every step. Nothing to add in the margin — try a harder problem or another chapter.',
  },
  'result.nextSkill': { ar: 'المهارة اللي بعدها', en: 'What to practise next' },
  'result.saved': { ar: 'اتحفظت في تاريخك على الجهاز', en: 'Saved to your device history' },

  'exercise.placeholder': { ar: 'اكتب إجابتك…', en: 'Your answer…' },
  'exercise.reveal': { ar: 'شوف الحل', en: 'Show the answer' },
  'exercise.answer': { ar: 'الإجابة', en: 'Answer' },
  'exercise.hint': { ar: 'تلميح', en: 'Hint' },
  'exercise.gotIt': { ar: 'حليتها صح', en: 'I got it' },
  'exercise.notYet': { ar: 'مش لسه', en: 'Not yet' },
  'exercise.gotItMsg': { ar: 'تمام. المهارة دي بقت معاك.', en: 'Good. That skill is yours now.' },
  'exercise.notYetMsg': { ar: 'عادي. اقرا الشرح فوق تاني وجرّب رقم تاني.', en: 'Fine. Read the explanation again and try a different number.' },

  'settings.title': { ar: 'الإعدادات', en: 'Settings' },
  'settings.aiTitle': { ar: 'مفتاح AI اختياري', en: 'Optional AI key' },
  'settings.aiDesc': {
    ar: 'الأداة شغالة كاملة من غير مفتاح. لو حبيت دقة أعلى في تقسيم المسائل الغريبة، حط مفتاحك هنا — بيتحفظ في متصفحك ومش بيتبعت لأي مكان غير مزوّد الخدمة.',
    en: 'The tool is fully functional without a key. For sharper splitting on unusual problems, add your key here. It stays in your browser and goes nowhere except the provider.',
  },
  'settings.provider': { ar: 'المزوّد', en: 'Provider' },
  'settings.key': { ar: 'المفتاح', en: 'API key' },
  'settings.model': { ar: 'الموديل', en: 'Model' },
  'settings.enable': { ar: 'استخدم المفتاح في التحليل', en: 'Use the key when analysing' },
  'settings.save': { ar: 'احفظ', en: 'Save' },
  'settings.saved': { ar: 'اتحفظ', en: 'Saved' },
  'settings.clear': { ar: 'امسح كل بياناتي', en: 'Wipe all my data' },
  'settings.cleared': { ar: 'اتمسحت', en: 'Wiped' },
  'settings.close': { ar: 'اقفل', en: 'Close' },
  'settings.keyWarn': {
    ar: 'المفتاح بيتخزن في المتصفح بس. لو جهازك مشترك، امسحه بعد ما تخلص.',
    en: 'The key is stored in this browser only. On a shared device, clear it when you\'re done.',
  },

  'footer.built': { ar: 'مبني لـ ConstructEd 2026', en: 'Built for ConstructEd 2026' },
  'footer.team': { ar: 'حمزة السيد عبدو ناشي · هادي نصر سعيد أبو أحمد', en: 'Hamza Elsayed Abdo Nashy · Hady Nasr Said Abu Ahmed' },
  'footer.ai': {
    ar: 'اتبنى بمساعدة أدوات AI (Claude Code) — والإفصاح الكامل موجود في الـwrite-up.',
    en: 'Built with the help of AI coding tools (Claude Code) — full disclosure is in the write-up.',
  },
  'footer.source': { ar: 'الكود على GitHub', en: 'Source on GitHub' },
  'footer.replayIntro': { ar: 'شوف الانترو', en: 'Watch the intro' },

  'misc.step': { ar: 'خطوة', en: 'Step' },
  'misc.back': { ar: 'رجوع', en: 'Back' },
  'misc.close': { ar: 'اقفل', en: 'Close' },
  'misc.optional': { ar: 'اختياري', en: 'optional' },
  'misc.skill': { ar: 'مهارة', en: 'skill' },
  'misc.of': { ar: 'من', en: 'of' },
}

export function makeT(lang: Lang) {
  return (key: string) => (S[key] ? S[key][lang] : key)
}

export type T = ReturnType<typeof makeT>
