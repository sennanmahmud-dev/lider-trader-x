export type StrategyOrigin = 'ORIGINAL_BOOK' | 'ADDITIONAL_EDUCATIONAL';

export interface StrategyDefinition {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  origin: StrategyOrigin;
  originLabelAr: string;
  descriptionAr: string;
  marketConditionsAr: string;
  setupRequirementsAr: string[];
  entryConfirmationAr: string[];
  invalidationConditionsAr: string[];
  stopLossMethodologyAr: string;
  takeProfitMethodologyAr: string;
  riskRewardExample: {
    riskPipsOrPoints: number;
    rewardPipsOrPoints: number;
    ratioText: string;
  };
  chartExampleNoteAr: string;
  commonMistakesAr: string[];
  backtestNoticeAr: string; // Never invent win rates
}
