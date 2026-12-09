import { BRAND } from '../constants/brand';
import { AcademyChapter } from '../types/academy';

/**
 * Verified 9-chapter structure of Mahmoud Sennan's original trading book.
 * IMPORTANT: Original PDF text, diagrams, and examples are NOT invented here.
 * Chapters remain in AWAITING_ORIGINAL_PDF status until the owner uploads the
 * verified PDF chapters via the Owner Admin Panel.
 */
export const VERIFIED_ACADEMY_CHAPTERS: AcademyChapter[] = [
  {
    id: 'ch-1',
    number: 1,
    titleAr: 'الشموع اليابانية',
    titleEn: 'Japanese Candlesticks',
    introductionAr:
      'الفصل الأول من الكتاب الأصلي للأستاذ محمود سنان: دراسة بنية الشمعة اليابانية (الافتتاح، الإغلاق، القمة، القاع، والذيل) ودلالاتها السعرية.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch1-l1',
        chapterId: 'ch-1',
        order: 1,
        titleAr: 'مكونات الشمعة اليابانية وقراءة السعر',
        titleEn: 'Anatomy of a Japanese Candlestick',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Open / Close', meaningAr: 'سعر الافتتاح وسعر الإغلاق' },
          { term: 'High / Low (Wick)', meaningAr: 'أعلى وأدنى سعر (الذيل/الفتيل)' },
          { term: 'Body', meaningAr: 'جسم الشمعة' },
        ],
        practicalExerciseAr:
          'افتح الرسم البياني على فريم 5 دقائق وحدد جسم الشمعة والذيل العلوي والسفلي لـ 5 شموع متتالية.',
        quiz: [
          {
            id: 'q-ch1-1',
            questionAr: 'ماذا يمثل جسم الشمعة اليابانية؟',
            optionsAr: [
              'المسافة بين سعر الافتتاح وسعر الإغلاق',
              'أعلى سعر وصل إليه السوق فقط',
              'حجم التداول فقط',
            ],
            correctIndex: 0,
            explanationAr: 'جسم الشمعة يوضح النطاق بين سعر الافتتاح وسعر الإغلاق خلال الفترة الزمنية.',
          },
        ],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-2',
    number: 2,
    titleAr: 'نماذج الشموع اليابانية',
    titleEn: 'Candlestick Patterns',
    introductionAr:
      'الفصل الثاني من الكتاب الأصلي: النماذج الانعكاسية والاستمرارية للشموع اليابانية وشروط التحقق الخاصة بها.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch2-l1',
        chapterId: 'ch-2',
        order: 1,
        titleAr: 'شروط قراءة نماذج الشموع في سياق السوق',
        titleEn: 'Contextual Reading of Candlestick Patterns',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Pin Bar / Hammer', meaningAr: 'شمعة المطرقة / البن بار' },
          { term: 'Engulfing', meaningAr: 'الشمعة الابتلاعية' },
          { term: 'Doji', meaningAr: 'شمعة الدوجي (الحيرة)' },
        ],
        practicalExerciseAr:
          'ابحث في الرسم البياني عن نموذج ابتلاعي عند مستوى دعم أو مقاومة واضح وتأكد من إغلاق الشمعة.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-3',
    number: 3,
    titleAr: 'الدعم والمقاومة (SNR)',
    titleEn: 'Support and Resistance — SNR',
    introductionAr:
      'الفصل الثالث من الكتاب الأصلي: تحديد مستويات الدعم والمقاومة وتبادل الأدوار (Role Reversal).',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch3-l1',
        chapterId: 'ch-3',
        order: 1,
        titleAr: 'رسم مستويات الدعم والمقاومة الصحيحة',
        titleEn: 'Drawing Valid SNR Levels',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Support (S)', meaningAr: 'مستوى الدعم' },
          { term: 'Resistance (R)', meaningAr: 'مستوى المقاومة' },
          { term: 'Breakout & Retest', meaningAr: 'الكسر وإعادة الاختبار' },
        ],
        practicalExerciseAr:
          'استخدم أداة الدعم والمقاومة في شاشة التحليل المباشر لتحديد أقرب منطقتين رئيسيتين.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-4',
    number: 4,
    titleAr: 'خطوط الاتجاه والقنوات السعرية',
    titleEn: 'Trendlines and Price Channels',
    introductionAr:
      'الفصل الرابع من الكتاب الأصلي: قواعد رسم خط الاتجاه الصاعد والهابط والقنوات السعرية.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch4-l1',
        chapterId: 'ch-4',
        order: 1,
        titleAr: 'شروط رسم الترند والقناة السعرية',
        titleEn: 'Trendline & Channel Construction Rules',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Uptrend / Downtrend', meaningAr: 'الاتجاه الصاعد والاتجاه الهابط' },
          { term: 'Price Channel', meaningAr: 'القناة السعرية' },
        ],
        practicalExerciseAr:
          'ارسم خط اتجاه يربط بين قاعين متصاعدين على الأقل على فريم 15 دقيقة.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-5',
    number: 5,
    titleAr: 'نماذج البرايس أكشن',
    titleEn: 'Price Action Patterns',
    introductionAr:
      'الفصل الخامس من الكتاب الأصلي: نماذج حركة السعر وتشكيلات القمم والقيعان.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch5-l1',
        chapterId: 'ch-5',
        order: 1,
        titleAr: 'تشكيلات البرايس أكشن الأساسية',
        titleEn: 'Core Price Action Formations',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Price Action', meaningAr: 'حركة السعر المجردة' },
          { term: 'Double Top / Double Bottom', meaningAr: 'القمة المزدوجة والقاع المزدوج' },
        ],
        practicalExerciseAr:
          'راجع صفحة استراتيجية نماذج M/W/N وقارنها بحركة السعر التاريخية.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-6',
    number: 6,
    titleAr: 'الزخم (Momentum)',
    titleEn: 'Momentum',
    introductionAr:
      'الفصل السادس من الكتاب الأصلي: قياس قوة الدفع السعري وضعف الزخم قبل الانعكاسات.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch6-l1',
        chapterId: 'ch-6',
        order: 1,
        titleAr: 'قراءة الزخم الصاعد والهابط',
        titleEn: 'Reading Bullish and Bearish Momentum',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Momentum', meaningAr: 'الزخم السعري' },
          { term: 'Exhaustion', meaningAr: 'استنزاف الزخم' },
        ],
        practicalExerciseAr:
          'قارن أحجام أجسام الشموع المتتالية عند الاقتراب من مستوى مقاومة رئيسي.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-7',
    number: 7,
    titleAr: 'اختيار الزوج المناسب وتوقيت التداول',
    titleEn: 'Choosing the Right Pair and Trading Timing',
    introductionAr:
      'الفصل السابع من الكتاب الأصلي: معايير اختيار أزواج التداول والسيولة والجلسات الزمنية المناسبة.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch7-l1',
        chapterId: 'ch-7',
        order: 1,
        titleAr: 'معايير اختيار السوق والجلسة',
        titleEn: 'Pair Selection and Session Timing',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'London / New York Session', meaningAr: 'جلسة لندن وجلسة نيويورك' },
          { term: 'Spread / Volatility', meaningAr: 'السبريد والتقلب السعري' },
        ],
        practicalExerciseAr:
          'دوّن في خطتك اليومية الأزواج التي تتجنبها وقت الأخبار القوية أو ضعف السيولة.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-8',
    number: 8,
    titleAr: 'إدارة رأس المال',
    titleEn: 'Capital Management',
    introductionAr:
      'الفصل الثامن من الكتاب الأصلي: حماية رأس المال، حجم المخاطرة، وحد الخسارة اليومي.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch8-l1',
        chapterId: 'ch-8',
        order: 1,
        titleAr: 'قواعد حماية رأس المال ونسبة المخاطرة',
        titleEn: 'Capital Protection & Risk Rules',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Risk Management', meaningAr: 'إدارة المخاطر' },
          { term: 'Risk-to-Reward (R:R)', meaningAr: 'نسبة العائد للمخاطرة' },
        ],
        practicalExerciseAr:
          'استخدم حاسبة إدارة رأس المال في التطبيق لتحديد حجم الصفقة بما لا يتجاوز 1%-2%.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
  {
    id: 'ch-9',
    number: 9,
    titleAr: 'سيكولوجية التداول',
    titleEn: 'Trading Psychology',
    introductionAr:
      'الفصل التاسع من الكتاب الأصلي: الخوف، الطمع، الغضب والانتقام، العشوائية، ونفاد الصبر.',
    sourceStatus: 'AWAITING_ORIGINAL_PDF',
    pdfUploadedByOwner: false,
    copyrightFooter: BRAND.copyrightNotice,
    lessons: [
      {
        id: 'ch9-l1',
        chapterId: 'ch-9',
        order: 1,
        titleAr: 'الركائز الخمس في سيكولوجية المتداول',
        titleEn: 'The Five Pillars of Trading Psychology',
        sourceStatus: 'AWAITING_ORIGINAL_PDF',
        authorExplanationAr:
          'بانتظار رفع نص الفصل الأصلي من ملف PDF المعتمد للأستاذ محمود سنان عبر لوحة تحكم المالك.',
        englishTerms: [
          { term: 'Revenge Trading', meaningAr: 'التداول الانتقامي' },
          { term: 'Discipline', meaningAr: 'الانضباط السلوكي' },
        ],
        practicalExerciseAr:
          'انتقل إلى قسم LIDER MINDSET وسجل تقييم الجاهزية النفسية قبل بدء جلستك.',
        quiz: [],
        copyrightNotice: BRAND.lessonCopyright,
      },
    ],
  },
];
