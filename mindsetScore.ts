import { EmotionJournalEntry, ReadinessAssessment } from '../types/mindset';

export interface DisciplineReport {
  personalDisciplineScore: number; // 0 - 100, educational self-tracking only (NOT medical)
  ruleViolationCount: number;
  revengeTradingAlert: boolean;
  disclaimerAr: string;
}

export function evaluateDiscipline(
  emotions: EmotionJournalEntry[],
  latestReadiness?: ReadinessAssessment
): DisciplineReport {
  let score = 100;
  let ruleViolationCount = 0;
  let revengeCount = 0;

  for (const item of emotions) {
    if (item.ruleViolated) {
      ruleViolationCount++;
      score -= 12;
    }
    if (!item.followedPlan) {
      score -= 8;
    }
    if (item.emotion === 'ANGER' || item.emotion === 'GREED') {
      revengeCount++;
      score -= 6;
    }
  }

  if (latestReadiness?.chasingLossesUrge) {
    score -= 20;
  }

  const clamped = Math.max(0, Math.min(100, score));
  const revengeTradingAlert =
    Boolean(latestReadiness?.chasingLossesUrge) || revengeCount >= 2;

  return {
    personalDisciplineScore: clamped,
    ruleViolationCount,
    revengeTradingAlert,
    disclaimerAr:
      'مؤشر الانضباط الشخصي هو أداة متابعة تعليمية ذاتية لسلوك التداول، ولا يُعد تشخيصاً طبياً أو نفسياً.',
  };
}
