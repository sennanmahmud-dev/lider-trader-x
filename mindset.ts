export type EmotionTag =
  | 'CALM'
  | 'FEAR'
  | 'GREED'
  | 'ANGER'
  | 'IMPATIENCE'
  | 'OVERCONFIDENCE'
  | 'DISCIPLINED';

export interface MindsetTopic {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  origin: 'ORIGINAL_BOOK' | 'APP_EXERCISE';
  bookSummaryNoticeAr: string;
  practicalExercisesAr: string[];
  quizQuestionAr: string;
  quizOptionsAr: string[];
  quizCorrectIndex: number;
}

export interface ReadinessAssessment {
  id: string;
  dateIso: string;
  sleepQuality: number; // 1-5
  emotionalCalmness: number; // 1-5
  planPrepared: boolean;
  chasingLossesUrge: boolean;
  readyToTrade: boolean;
  warningMessageAr?: string;
}

export interface EmotionJournalEntry {
  id: string;
  createdAtIso: string;
  phase: 'BEFORE_TRADE' | 'AFTER_TRADE';
  emotion: EmotionTag;
  intensity: number; // 1-5
  followedPlan: boolean;
  ruleViolated: boolean;
  noteAr: string;
}

export interface TradingJournalEntry {
  id: string;
  symbol: string;
  dateTimeIso: string;
  timeframe: string;
  strategyUsed: string;
  direction: 'BUY' | 'SELL';
  entryPrice: number;
  exitPrice: number;
  stopLoss: number;
  takeProfit: number;
  result: 'WIN' | 'LOSS' | 'BREAKEVEN';
  pnlAmount: number;
  riskRewardRatio: number;
  screenshotUri?: string;
  reasonForEntryAr: string;
  emotionalState: EmotionTag;
  lessonsLearnedAr: string;
  ruleViolated: boolean;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'STUDENT' | 'OWNER_ADMIN';
  preferredLanguage: 'ar';
  createdAtIso: string;
}
