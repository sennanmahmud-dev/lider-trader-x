import { TradingJournalEntry } from '../types/mindset';

export interface JournalStatistics {
  totalTrades: number;
  winningTrades: number;
  losingTrades: number;
  breakevenTrades: number;
  winRatePercent: number;
  averageRiskReward: number;
  netPnl: number;
  ruleViolationsCount: number;
  byStrategy: Record<
    string,
    { total: number; wins: number; winRatePercent: number; netPnl: number }
  >;
}

export function computeJournalStatistics(entries: TradingJournalEntry[]): JournalStatistics {
  const totalTrades = entries.length;
  if (totalTrades === 0) {
    return {
      totalTrades: 0,
      winningTrades: 0,
      losingTrades: 0,
      breakevenTrades: 0,
      winRatePercent: 0,
      averageRiskReward: 0,
      netPnl: 0,
      ruleViolationsCount: 0,
      byStrategy: {},
    };
  }

  let winningTrades = 0;
  let losingTrades = 0;
  let breakevenTrades = 0;
  let totalRR = 0;
  let netPnl = 0;
  let ruleViolationsCount = 0;
  const byStrategy: JournalStatistics['byStrategy'] = {};

  for (const e of entries) {
    if (e.result === 'WIN') winningTrades++;
    else if (e.result === 'LOSS') losingTrades++;
    else breakevenTrades++;

    totalRR += e.riskRewardRatio;
    netPnl += e.pnlAmount;
    if (e.ruleViolated) ruleViolationsCount++;

    if (!byStrategy[e.strategyUsed]) {
      byStrategy[e.strategyUsed] = { total: 0, wins: 0, winRatePercent: 0, netPnl: 0 };
    }
    const bucket = byStrategy[e.strategyUsed];
    bucket.total++;
    if (e.result === 'WIN') bucket.wins++;
    bucket.netPnl += e.pnlAmount;
  }

  for (const key of Object.keys(byStrategy)) {
    const b = byStrategy[key];
    b.winRatePercent = Number(((b.wins / b.total) * 100).toFixed(1));
    b.netPnl = Number(b.netPnl.toFixed(2));
  }

  return {
    totalTrades,
    winningTrades,
    losingTrades,
    breakevenTrades,
    winRatePercent: Number(((winningTrades / totalTrades) * 100).toFixed(1)),
    averageRiskReward: Number((totalRR / totalTrades).toFixed(2)),
    netPnl: Number(netPnl.toFixed(2)),
    ruleViolationsCount,
    byStrategy,
  };
}
