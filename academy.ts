export type BookContentSourceStatus = 'AWAITING_ORIGINAL_PDF' | 'PUBLISHED_FROM_PDF';

export interface QuizQuestion {
  id: string;
  questionAr: string;
  optionsAr: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface AcademyLesson {
  id: string;
  chapterId: string;
  order: number;
  titleAr: string;
  titleEn: string;
  sourceStatus: BookContentSourceStatus;
  authorExplanationAr: string; // Populated strictly from Mahmoud Sennan's original PDF
  englishTerms: { term: string; meaningAr: string }[];
  diagramNoteAr?: string;
  chartExampleCaptionAr?: string;
  practicalExerciseAr: string;
  quiz: QuizQuestion[];
  copyrightNotice: string;
}

export interface AcademyChapter {
  id: string;
  number: number;
  titleAr: string;
  titleEn: string;
  introductionAr: string;
  sourceStatus: BookContentSourceStatus;
  pdfUploadedByOwner: boolean;
  lessons: AcademyLesson[];
  copyrightFooter: string;
}

export interface StudentProgress {
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  lastReadLessonId: string | null;
  notesByLessonId: Record<string, string>;
  quizScoresByLessonId: Record<string, number>;
}
