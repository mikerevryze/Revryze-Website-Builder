// SAMPLE SLICE from one client account (13 weeks, 4 simultaneous prelaunches).
// Never present these counts as Revryze cumulative totals anywhere in the UI.
export const headline = {
  totalWins: 364,
  rawWins: 394,
  meanCycleDays: 7.7,
  medianCycleDays: 3.5,
  sameDayPct: 15,
  within24hPct: 32,
  within3dPct: 50,
  within7dPct: 72,
  over30dPct: 5,
  longestResurrectedLeadDays: 83,
  roiRange: "7-10x",
  bookedCallCloseRate: 80,
  cdlCloseMultiplier: 3.5,
  paidCplRange: "$16-20",
  under150MemberChurnRisk: 80,
  standardEngagementWeeks: 16,
  avgactualWeeks: 18.5,
  postOpenTailDays: 30,
};

export const cycleBuckets = [
  { label: "Same day", count: 53, pct: 14.6 },
  { label: "1 day", count: 63, pct: 17.3 },
  { label: "2-3 days", count: 66, pct: 18.1 },
  { label: "4-7 days", count: 79, pct: 21.7 },
  { label: "8-14 days", count: 51, pct: 14.0 },
  { label: "15-30 days", count: 34, pct: 9.3 },
  { label: "31-60 days", count: 12, pct: 3.3 },
  { label: "61+ days", count: 6, pct: 1.6 },
];

// campaign week index (1 = first week with wins), wins that week, mean & max lead age at purchase
export const weeklyData = [
  { week: 1,  wins: 13, meanAgeDays: 0.5,  maxAgeDays: 2 },
  { week: 2,  wins: 21, meanAgeDays: 3.0,  maxAgeDays: 9 },
  { week: 3,  wins: 24, meanAgeDays: 3.8,  maxAgeDays: 14 },
  { week: 4,  wins: 18, meanAgeDays: 6.7,  maxAgeDays: 21 },
  { week: 5,  wins: 15, meanAgeDays: 8.6,  maxAgeDays: 21 },
  { week: 6,  wins: 12, meanAgeDays: 6.5,  maxAgeDays: 21 },
  { week: 7,  wins: 37, meanAgeDays: 7.9,  maxAgeDays: 34 },
  { week: 8,  wins: 30, meanAgeDays: 2.9,  maxAgeDays: 9 },
  { week: 9,  wins: 46, meanAgeDays: 4.4,  maxAgeDays: 13 },
  { week: 10, wins: 39, meanAgeDays: 10.7, maxAgeDays: 52 },
  { week: 11, wins: 24, meanAgeDays: 8.3,  maxAgeDays: 69 },
  { week: 12, wins: 58, meanAgeDays: 10.3, maxAgeDays: 64 },
  { week: 13, wins: 27, meanAgeDays: 19.7, maxAgeDays: 83 },
];

// Market names anonymized. No geographic identifiers anywhere.
export const markets = [
  { name: "Market A", wins: 219, medianDays: 3, meanDays: 7.4 },
  { name: "Market B", wins: 132, medianDays: 4, meanDays: 8.8 },
  { name: "Market C", wins: 29,  medianDays: 2, meanDays: 5.8 },
  { name: "Market D", wins: 14,  medianDays: 2, meanDays: 6.1 },
];

export const monthlyLeadAge = [
  { month: "Month 1", meanAgeDays: 0.5 },
  { month: "Month 2", meanAgeDays: 5.0 },
  { month: "Month 3", meanAgeDays: 5.6 },
  { month: "Month 4", meanAgeDays: 12.9 },
];
