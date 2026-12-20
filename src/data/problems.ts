export type Subject = 'math' | 'physics' | 'chem' | 'code'

export interface CuratedStep {
  ar: string
  en: string
  skill: string
  /** Problem-specific margin line, replaces the generic "in this step" sentence */
  noteAr?: string
  noteEn?: string
}

export interface CuratedProblem {
  id: string
  subject: Subject
  titleAr: string
  titleEn: string
  statementAr: string
  statementEn: string
  sourceAr: string
  sourceEn: string
  steps: CuratedStep[]
}

export const PROBLEMS: CuratedProblem[] = [
  {
    id: 'math-chain',
    subject: 'math',
    titleAr: 'تفاضل: قاعدة السلسلة',
    titleEn: 'Calculus: the chain rule',
    statementAr: 'أوجد dy/dx للدالة y = (3x² + 1)⁵',
    statementEn: 'Find dy/dx for y = (3x² + 1)⁵',
    sourceAr: 'Math 1 — باب التفاضل',
    sourceEn: 'Math 1 — differentiation chapter',
    steps: [
      {
        ar: 'الدالة مركبة: الخارجية u⁵ والداخلية u = 3x² + 1',
        en: 'The function is composite: outer u⁵, inner u = 3x² + 1',
        skill: 'decompose',
        noteAr: 'شوف القوس: كل اللي جوّه بيتحسب الأول، وبعدين الأُس بيتطبّق على الناتج. الطبقة الخارجية هي اللي بتلمس النتيجة الأخيرة.',
        noteEn: 'Look at the bracket: everything inside is computed first, then the power applies to that result. The outer layer is the one touching the final value.',
      },
      {
        ar: 'نشتق الخارج بالنسبة لـu: dy/du = 5u⁴',
        en: 'Differentiate the outer part with respect to u: dy/du = 5u⁴',
        skill: 'power-rule',
      },
      {
        ar: 'نشتق الداخل بالنسبة لـx: du/dx = 6x',
        en: 'Differentiate the inner part with respect to x: du/dx = 6x',
        skill: 'diff-inner',
      },
      {
        ar: 'نضرب الاتنين: dy/dx = 5u⁴ · 6x = 30x(3x² + 1)⁴',
        en: 'Multiply the two: dy/dx = 5u⁴ · 6x = 30x(3x² + 1)⁴',
        skill: 'chain-rule',
        noteAr: 'الضرب ده هو اللي بيميّز قاعدة السلسلة. لو نسيت 6x، الإجابة هتبقى ناقصة والدرجة كاملة بتضيع — ناس كتير بتقف هنا.',
        noteEn: 'This multiplication is the whole chain rule. Drop the 6x and the answer is incomplete — this is where most students stall.',
      },
      {
        ar: 'نعوّض u مرة تانية عشان النتيجة ترجع بدلالة x: dy/dx = 30x(3x² + 1)⁴',
        en: 'Put u back so the answer is in x: dy/dx = 30x(3x² + 1)⁴',
        skill: 'back-sub',
      },
    ],
  },
  {
    id: 'math-integral',
    subject: 'math',
    titleAr: 'تكامل: التعويض',
    titleEn: 'Calculus: integration by substitution',
    statementAr: 'احسب التكامل: ∫ 2x (x² + 1)³ dx',
    statementEn: 'Evaluate ∫ 2x (x² + 1)³ dx',
    sourceAr: 'Math 1 — باب التكامل',
    sourceEn: 'Math 1 — integration chapter',
    steps: [
      {
        ar: 'نفرض u = x² + 1',
        en: 'Let u = x² + 1',
        skill: 'u-sub',
        noteAr: 'اختيار u مش تخمين: بنختار الجزء اللي مشتقته (2x) موجودة برّه أصلًا. لو اخترت u = 2x هتتعب أكتر.',
        noteEn: 'Choosing u is not a guess: we pick the part whose derivative (2x) already sits outside. Choosing u = 2x would make it worse.',
      },
      {
        ar: 'نشتق: du = 2x dx',
        en: 'Differentiate: du = 2x dx',
        skill: 'diff-inner',
      },
      {
        ar: 'نعوّض في التكامل فيبقى ∫ u³ du',
        en: 'Substitute into the integral: it becomes ∫ u³ du',
        skill: 'substitute',
      },
      {
        ar: 'نكامل: u⁴/4 + C',
        en: 'Integrate: u⁴/4 + C',
        skill: 'integrate-power',
      },
      {
        ar: 'نرجع للمتغير الأصلي: (x² + 1)⁴ / 4 + C',
        en: 'Return to x: (x² + 1)⁴ / 4 + C',
        skill: 'back-sub',
      },
    ],
  },
  {
    id: 'physics-incline',
    subject: 'physics',
    titleAr: 'فيزياء: جسم على مستوى مائل',
    titleEn: 'Physics: block on an incline',
    statementAr: 'جسم كتلته 4 kg بينزلق على مستوى مائل أملس بزاوية 30°. أوجد عجلته. (g = 9.8 m/s²)',
    statementEn: 'A 4 kg block slides down a frictionless incline of 30°. Find its acceleration. (g = 9.8 m/s²)',
    sourceAr: 'Physics 1 — قوانين نيوتن',
    sourceEn: "Physics 1 — Newton's laws",
    steps: [
      {
        ar: 'المعطيات: m = 4 kg، θ = 30°، g = 9.8 m/s²، والسطح أملس (بدون احتكاك). المطلوب: a',
        en: 'Givens: m = 4 kg, θ = 30°, g = 9.8 m/s², smooth surface (no friction). Target: a',
        skill: 'read-given',
      },
      {
        ar: 'نحلل الوزن لمركبتين: موازية للسطح mg sinθ، وعمودية mg cosθ',
        en: 'Resolve the weight into two components: along the surface mg sinθ, perpendicular mg cosθ',
        skill: 'components',
      },
      {
        ar: 'القوة العمودية N = mg cosθ وتلغي المركبة العمودية، فمفيش حركة عمودية',
        en: 'The normal force N = mg cosθ cancels the perpendicular component, so there is no motion off the surface',
        skill: 'free-body',
        noteAr: 'على المستوى المائل N مش mg. دي أشهر غلطة في الباب ده، وبتظهر بعدين في حساب الاحتكاك كله.',
        noteEn: 'On an incline N is not mg. This is the most common slip in this chapter, and it corrupts any friction that follows.',
      },
      {
        ar: 'نيوتن التاني على اتجاه الحركة: mg sinθ = m a',
        en: "Newton's second law along the motion: mg sinθ = m a",
        skill: 'formula',
      },
      {
        ar: 'نقسم الطرفين على m فتلغي الكتلة: a = g sinθ',
        en: 'Divide both sides by m and the mass cancels: a = g sinθ',
        skill: 'isolate',
        noteAr: 'الكتلة اختصرت، وده معناه إن العجلة مستقلة عن الكتلة على سطح أملس. لو الناتج طلع فيه 4، يبقى فيه غلطة.',
        noteEn: 'The mass cancels, meaning acceleration is independent of mass on a smooth incline. If your answer contains 4, something went wrong.',
      },
      {
        ar: 'نعوّض: a = 9.8 × sin 30° = 9.8 × 0.5 = 4.9 m/s²',
        en: 'Substitute: a = 9.8 × sin 30° = 9.8 × 0.5 = 4.9 m/s²',
        skill: 'substitute',
      },
      {
        ar: 'النتيجة: a = 4.9 m/s² في اتجاه نزول السطح',
        en: 'Result: a = 4.9 m/s² down the incline',
        skill: 'finalize',
      },
    ],
  },
  {
    id: 'chem-stoich',
    subject: 'chem',
    titleAr: 'كيمياء: حساب بالستوكيومتري',
    titleEn: 'Chemistry: stoichiometry',
    statementAr: 'كام جرام CO₂ بيتكوّن لما 10 g من CH₄ تحترق احتراق كامل في الأكسجين؟ (M: CH₄ = 16، CO₂ = 44 g/mol)',
    statementEn: 'How many grams of CO₂ form when 10 g of CH₄ burns completely in oxygen? (M: CH₄ = 16, CO₂ = 44 g/mol)',
    sourceAr: 'Chemistry — الحسابات الكيميائية',
    sourceEn: 'Chemistry — chemical calculations',
    steps: [
      {
        ar: 'نوازن المعادلة: CH₄ + 2O₂ → CO₂ + 2H₂O',
        en: 'Balance the equation: CH₄ + 2O₂ → CO₂ + 2H₂O',
        skill: 'balance-eq',
      },
      {
        ar: 'نحسب مولات CH₄: n = 10 / 16 = 0.625 mol',
        en: 'Moles of CH₄: n = 10 / 16 = 0.625 mol',
        skill: 'moles',
        noteAr: 'الخطوة دي هي الجسر: الميزان بيديك جرامات، والمعادلة بتتكلم بالمولات. من غيرها مفيش أي حساب صح.',
        noteEn: 'This step is the bridge: the balance gives grams, the equation speaks moles. Nothing works without it.',
      },
      {
        ar: 'النسبة من المعادلة بين CH₄ و CO₂ هي 1:1، إذن مولات CO₂ = 0.625 mol',
        en: 'The equation ratio CH₄ : CO₂ is 1:1, so moles of CO₂ = 0.625 mol',
        skill: 'molar-ratio',
      },
      {
        ar: 'نحوّل المولات لجرامات: m = 0.625 × 44 = 27.5 g',
        en: 'Convert moles to grams: m = 0.625 × 44 = 27.5 g',
        skill: 'convert-mass',
      },
      {
        ar: 'النتيجة: 27.5 جرام من CO₂',
        en: 'Result: 27.5 g of CO₂',
        skill: 'finalize',
      },
    ],
  },
  {
    id: 'code-sum',
    subject: 'code',
    titleAr: 'برمجة: تتبع دالة',
    titleEn: 'Programming: tracing a function',
    statementAr: 'الدالة دي بترجع إيه لما nums = [3, 1, 4]؟',
    statementEn: 'What does this function return for nums = [3, 1, 4]?',
    sourceAr: 'Python — أساسيات الدوال واللوبات',
    sourceEn: 'Python — functions and loops',
    steps: [
      {
        ar: 'def total(nums):\n    s = 0',
        en: 'def total(nums):\n    s = 0',
        skill: 'read-given',
      },
      {
        ar: 'for n in nums:  ← اللوب هيمشي على كل عنصر: n = 3 ثم 1 ثم 4',
        en: 'for n in nums:  ← the loop visits each item: n = 3, then 1, then 4',
        skill: 'loop-trace',
        noteAr: 'اللوب مش بيلف مرة واحدة. عدّ اللفات بالعناصر: 3 عناصر = 3 لفات. أي زيادة أو نقص هنا بتغيّر الناتج كله.',
        noteEn: 'The loop does not run once. Count the passes by items: 3 items, 3 passes. One off and the answer changes.',
      },
      {
        ar: 's = s + n  ← s = 0+3 = 3، بعدين 3+1 = 4، بعدين 4+4 = 8',
        en: 's = s + n  ← s = 0+3 = 3, then 3+1 = 4, then 4+4 = 8',
        skill: 'accumulate',
      },
      {
        ar: 'return s  ← الدالة بترجع 8',
        en: 'return s  ← the function returns 8',
        skill: 'return-value',
      },
    ],
  },
  {
    id: 'math-limit',
    subject: 'math',
    titleAr: 'نهايات: صفر على صفر',
    titleEn: 'Limits: the 0/0 case',
    statementAr: 'احسب: lim(x→3) (x² − 9) / (x − 3)',
    statementEn: 'Evaluate lim(x→3) (x² − 9) / (x − 3)',
    sourceAr: 'Math 1 — باب النهايات',
    sourceEn: 'Math 1 — limits chapter',
    steps: [
      {
        ar: 'نعوّض تعويضًا مباشرًا: (9 − 9)/(3 − 3) = 0/0',
        en: 'Substitute directly: (9 − 9)/(3 − 3) = 0/0',
        skill: 'limit-eval',
        noteAr: 'صفر على صفر مش إجابة، دي علامة استفهام. معناها إن فيه عامل مشترك مخبّي الشكل الحقيقي — مش إن النهاية مش موجودة.',
        noteEn: '0/0 is not an answer, it is a question mark. A common factor is hiding the real shape; the limit itself may well exist.',
      },
      {
        ar: 'نحلل البسط كفرق مربعين: x² − 9 = (x − 3)(x + 3)',
        en: 'Factor the numerator as a difference of squares: x² − 9 = (x − 3)(x + 3)',
        skill: 'factor-cancel',
      },
      {
        ar: 'نختصر العامل المشترك (x − 3) من البسط والمقام',
        en: 'Cancel the common factor (x − 3) from numerator and denominator',
        skill: 'factor-cancel',
        noteAr: 'الاختصار مسموح هنا لأن x بتقرب من 3 من غير ما تساويها، يعني (x − 3) مش صفر بالظبط.',
        noteEn: 'Cancelling is legal here because x approaches 3 without equalling it, so (x − 3) is never exactly zero.',
      },
      {
        ar: 'نعوّض تاني في الشكل المختصر: x + 3 = 6',
        en: 'Substitute again into the simplified form: x + 3 = 6',
        skill: 'substitute',
      },
      {
        ar: 'النتيجة: النهاية = 6',
        en: 'Result: the limit is 6',
        skill: 'finalize',
      },
    ],
  },
  {
    id: 'physics-ohm',
    subject: 'physics',
    titleAr: 'فيزياء: دايرة على التوالي',
    titleEn: 'Physics: a series circuit',
    statementAr: 'بطارية جهدها 12 V موصولة على مقاومتين 4 Ω و 8 Ω على التوالي. أوجد التيار في الدايرة.',
    statementEn: 'A 12 V battery is connected across 4 Ω and 8 Ω resistors in series. Find the current.',
    sourceAr: 'Physics — الكهربية',
    sourceEn: 'Physics — electricity',
    steps: [
      {
        ar: 'المعطيات: V = 12 V، R₁ = 4 Ω، R₂ = 8 Ω، والمطلوب: I',
        en: 'Givens: V = 12 V, R₁ = 4 Ω, R₂ = 8 Ω. Target: I',
        skill: 'read-given',
      },
      {
        ar: 'المقاومتان على التوالي، فالمقاومة المكافئة R = 4 + 8 = 12 Ω',
        en: 'The resistors are in series, so the equivalent resistance is R = 4 + 8 = 12 Ω',
        skill: 'ohm-series',
        noteAr: 'التوالي معناه إن التيار بيمر في الاتنين بالتبادل، فالمقاومات بتتجمع. لو كانوا توازي كان المقاومة المكافئة أصغر من أصغر مقاومة.',
        noteEn: 'Series means the same current passes through both, so resistances add. In parallel the equivalent resistance would be smaller than the smallest one.',
      },
      {
        ar: 'نطبّق قانون أوم: I = V / R = 12 / 12',
        en: "Apply Ohm's law: I = V / R = 12 / 12",
        skill: 'formula',
      },
      {
        ar: 'النتيجة: I = 1 A، ونفس التيار يمر في المقاومتين',
        en: 'Result: I = 1 A, and the same current flows through both resistors',
        skill: 'finalize',
      },
    ],
  },
  {
    id: 'chem-ph',
    subject: 'chem',
    titleAr: 'كيمياء: الأس الهيدروجيني',
    titleEn: 'Chemistry: pH of a strong acid',
    statementAr: 'أوجد pH لمحلول HCl تركيزه 0.01 M.',
    statementEn: 'Find the pH of a 0.01 M HCl solution.',
    sourceAr: 'Chemistry — الاتزان الأيوني',
    sourceEn: 'Chemistry — ionic equilibrium',
    steps: [
      {
        ar: 'HCl حمض قوي بيتفكك كامل، فتركيز H⁺ يساوي تركيز الحمض: [H⁺] = 0.01 M',
        en: 'HCl is a strong acid that dissociates fully, so [H⁺] equals the acid concentration: 0.01 M',
        skill: 'ph-log',
        noteAr: 'لو الحمض ضعيف كانت دي هتبقى غلطة: لازم تحسب نسبة التفكك. "قوي" هي الكلمة اللي بتخلي الخطوة دي صح.',
        noteEn: 'For a weak acid this step would be wrong: you would need the degree of dissociation. "Strong" is the word that makes it valid.',
      },
      {
        ar: 'نطبّق القانون: pH = −log[H⁺] = −log(0.01)',
        en: 'Apply the definition: pH = −log[H⁺] = −log(0.01)',
        skill: 'formula',
      },
      {
        ar: 'نحسب اللوغاريتم: 0.01 = 10⁻²، إذن −log(10⁻²) = 2',
        en: 'Evaluate the log: 0.01 = 10⁻², so −log(10⁻²) = 2',
        skill: 'ph-log',
      },
      {
        ar: 'النتيجة: pH = 2، والمحلول حمضي لأن 2 < 7',
        en: 'Result: pH = 2, acidic because 2 < 7',
        skill: 'finalize',
      },
    ],
  },
]

export const SUBJECT_LABEL: Record<Subject, { ar: string; en: string }> = {
  math: { ar: 'رياضة', en: 'Math' },
  physics: { ar: 'فيزياء', en: 'Physics' },
  chem: { ar: 'كيمياء', en: 'Chemistry' },
  code: { ar: 'برمجة', en: 'Code' },
}
