import { MindsetTopic } from '../types/mindset';

export const MINDSET_CORE_TOPICS: MindsetTopic[] = [
  {
    id: 'mindset-1',
    order: 1,
    titleAr: 'الخوف من دخول الصفقات',
    titleEn: 'Fear of Entering Trades',
    origin: 'ORIGINAL_BOOK',
    bookSummaryNoticeAr:
      'محور أساسي من فصل سيكولوجية التداول في الكتاب الأصلي للأستاذ محمود سنان (بانتظار رفع النص الكامل من PDF).',
    practicalExercisesAr: [
      'اكتب شروط دخول الصفقة في 3 نقاط قبل فتح الشارت.',
      'التزم بحجم مخاطرة صغير ومقبول نفسياً (0.5% - 1%) لتقليل التردد.',
    ],
    quizQuestionAr: 'ما السبب الأكثر شيوعاً للخوف من الدخول رغم تحقق شروط الاستراتيجية؟',
    quizOptionsAr: [
      'المخاطرة بمبلغ أكبر من قدرة التحمل النفسي أو غياب خطة واضحة',
      'استخدام فريم زمني واضح',
      'تحديد وقف الخسارة مسبقاً',
    ],
    quizCorrectIndex: 0,
  },
  {
    id: 'mindset-2',
    order: 2,
    titleAr: 'الطمع',
    titleEn: 'Greed',
    origin: 'ORIGINAL_BOOK',
    bookSummaryNoticeAr:
      'محور أساسي من فصل سيكولوجية التداول في الكتاب الأصلي للأستاذ محمود سنان.',
    practicalExercisesAr: [
      'حدد هدف جني الأرباح قبل فتح الصفقة ولا تحركه بدافع الطمع.',
      'أغلق المنصة بعد تحقيق هدف الجلسة اليومي.',
    ],
    quizQuestionAr: 'كيف يظهر الطمع أثناء الصفقة الرابحة؟',
    quizOptionsAr: [
      'إلغاء هدف الربح المحدد ومضاعفة الحجم دون قاعدة',
      'الالتزام بنسبة العائد للمخاطرة المخططة',
      'تدوين الصفقة في السجل',
    ],
    quizCorrectIndex: 0,
  },
  {
    id: 'mindset-3',
    order: 3,
    titleAr: 'الغضب والتداول الانتقامي',
    titleEn: 'Anger and Revenge Trading',
    origin: 'ORIGINAL_BOOK',
    bookSummaryNoticeAr:
      'محور أساسي من فصل سيكولوجية التداول في الكتاب الأصلي للأستاذ محمود سنان.',
    practicalExercisesAr: [
      'عند تسجيل خسارتين متتاليتين، توقف عن التداول فوراً لمدة لا تقل عن ساعتين.',
      'فعّل قائمة التحقق للتوقف عن التداول (Stop-Trading Checklist).',
    ],
    quizQuestionAr: 'ما التصرف الصحيح بعد خسارة تسبب لك الغضب؟',
    quizOptionsAr: [
      'التوقف الفوري وإغلاق الشارت لحماية رأس المال',
      'مضاعفة حجم الصفقة التالية لتعويض الخسارة فوراً',
      'الدخول في أي زوج متاح',
    ],
    quizCorrectIndex: 0,
  },
  {
    id: 'mindset-4',
    order: 4,
    titleAr: 'الدخول العشوائي وغير المنضبط',
    titleEn: 'Random and Undisciplined Entries',
    origin: 'ORIGINAL_BOOK',
    bookSummaryNoticeAr:
      'محور أساسي من فصل سيكولوجية التداول في الكتاب الأصلي للأستاذ محمود سنان.',
    practicalExercisesAr: [
      'امنع نفسك من فتح أي صفقة لا يمكنك كتابة سببها الفني في سطر واحد.',
      'راجع سجل التداول أسبوعياً لحساب عدد الصفقات المخالفة للخطة.',
    ],
    quizQuestionAr: 'ما العلامة الواضحة على الدخول العشوائي؟',
    quizOptionsAr: [
      'فتح صفقة بدافع الملل أو الخوف من فوات الفرصة دون تحقق شروط الاستراتيجية',
      'انتظار إغلاق الشمعة عند مستوى دعم',
      'حساب وقف الخسارة قبل الدخول',
    ],
    quizCorrectIndex: 0,
  },
  {
    id: 'mindset-5',
    order: 5,
    titleAr: 'نفاد الصبر وتوقعات النمو السريع غير الواقعية',
    titleEn: 'Impatience and Unrealistic Capital Growth Expectations',
    origin: 'ORIGINAL_BOOK',
    bookSummaryNoticeAr:
      'محور أساسي من فصل سيكولوجية التداول في الكتاب الأصلي للأستاذ محمود سنان.',
    practicalExercisesAr: [
      'استبدل هدف "مضاعفة الحساب في أسبوع" بهدف "الالتزام بالخطة لـ 20 صفقة متتالية".',
      'تدرّب على مراقبة الشارت لمدة 15 دقيقة دون فتح أي صفقة.',
    ],
    quizQuestionAr: 'لماذا تضر توقعات الثراء السريع بنتائج المتداول؟',
    quizOptionsAr: [
      'تدفع إلى رفع المخاطرة وكسر قواعد إدارة رأس المال',
      'تزيد من دقة قراءة الشموع',
      'تقلل من عدد الصفقات الخاسرة تلقائياً',
    ],
    quizCorrectIndex: 0,
  },
];
