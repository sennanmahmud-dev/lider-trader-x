export interface RiskCalculationInput {
  accountBalance: number;
  riskPercentPerTrade: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice: number;
  dailyLossLimitPercent: number;
  currentDailyLossAmount: number;
  openTradesExposurePercent: number;
  maxExposurePercent: number;
}

export interface RiskCalculationResult {
  isValid: boolean;
  riskAmount: number;
  stopDistance: number;
  rewardDistance: number;
  riskRewardRatio: number;
  suggestedPositionUnits: number;
  exceedsDailyLossLimit: boolean;
  exceedsRecommendedRisk: boolean;
  exceedsExposureLimit: boolean;
  warningsAr: string[];
}

export function calculateRiskAndPosition(input: RiskCalculationInput): RiskCalculationResult {
  const warningsAr: string[] = [];

  if (
    input.accountBalance <= 0 ||
    input.riskPercentPerTrade <= 0 ||
    input.entryPrice <= 0 ||
    input.stopLossPrice <= 0
  ) {
    return {
      isValid: false,
      riskAmount: 0,
      stopDistance: 0,
      rewardDistance: 0,
      riskRewardRatio: 0,
      suggestedPositionUnits: 0,
      exceedsDailyLossLimit: false,
      exceedsRecommendedRisk: false,
      exceedsExposureLimit: false,
      warningsAr: ['يرجى إدخال قيم موجبة وصحيحة للحساب وسعر الدخول ووقف الخسارة.'],
    };
  }

  const riskAmount = (input.accountBalance * input.riskPercentPerTrade) / 100;
  const stopDistance = Math.abs(input.entryPrice - input.stopLossPrice);
  const rewardDistance = Math.abs(input.takeProfitPrice - input.entryPrice);
  const riskRewardRatio = stopDistance > 0 ? rewardDistance / stopDistance : 0;
  const suggestedPositionUnits = stopDistance > 0 ? riskAmount / stopDistance : 0;

  const dailyLossLimitAmount = (input.accountBalance * input.dailyLossLimitPercent) / 100;
  const exceedsDailyLossLimit =
    input.currentDailyLossAmount + riskAmount > dailyLossLimitAmount;
  const exceedsRecommendedRisk = input.riskPercentPerTrade > 2;
  const exceedsExposureLimit =
    input.openTradesExposurePercent + input.riskPercentPerTrade > input.maxExposurePercent;

  if (exceedsRecommendedRisk) {
    warningsAr.push(
      'تحذير: نسبة المخاطرة تتجاوز 2% في الصفقة الواحدة، مما يرفع احتمالية استنزاف رأس المال.'
    );
  }
  if (exceedsDailyLossLimit) {
    warningsAr.push(
      'توقف: هذه الصفقة ستتجاوز حد الخسارة اليومي الذي حددته لحماية رأس مالك.'
    );
  }
  if (exceedsExposureLimit) {
    warningsAr.push(
      'تحذير انكشاف: إجمالي المخاطرة المفتوحة سيتجاوز الحد الأقصى المسموح به.'
    );
  }
  if (riskRewardRatio > 0 && riskRewardRatio < 1.5) {
    warningsAr.push(
      'تنبيه العائد للمخاطرة: نسبة العائد للمخاطرة أقل من 1:1.5؛ راجع جدوى الصفقة.'
    );
  }

  return {
    isValid: stopDistance > 0,
    riskAmount: Number(riskAmount.toFixed(2)),
    stopDistance: Number(stopDistance.toFixed(5)),
    rewardDistance: Number(rewardDistance.toFixed(5)),
    riskRewardRatio: Number(riskRewardRatio.toFixed(2)),
    suggestedPositionUnits: Number(suggestedPositionUnits.toFixed(4)),
    exceedsDailyLossLimit,
    exceedsRecommendedRisk,
    exceedsExposureLimit,
    warningsAr,
  };
}
