// Mock data for CodeAurora Quant
export type Trend = "up" | "down" | "flat";

export const marketSummary = {
  btc: {
    symbol: "BTC/USD",
    name: "Bitcoin",
    price: 71834.21,
    change: 1284.4,
    changePct: 1.82,
    high: 72410.0,
    low: 70110.5,
    volume: "38.4B",
    volatility: 2.41,
  },
  xau: {
    symbol: "XAU/USD",
    name: "Gold Spot",
    price: 2384.55,
    change: -8.12,
    changePct: -0.34,
    high: 2401.2,
    low: 2376.4,
    volume: "12.1B",
    volatility: 0.82,
  },
};

export const kpis = [
  { label: "Portfolio Value", value: "$248,512.40", delta: "+2.14%", trend: "up" as const },
  { label: "Daily P/L", value: "+$3,184.22", delta: "+1.29%", trend: "up" as const },
  { label: "Weekly P/L", value: "+$11,420.10", delta: "+4.81%", trend: "up" as const },
  { label: "Monthly P/L", value: "+$26,118.55", delta: "+11.74%", trend: "up" as const },
  { label: "Open Trades", value: "7", delta: "3 long · 4 short", trend: "flat" as const },
  { label: "Win Rate", value: "68.4%", delta: "+1.8% MoM", trend: "up" as const },
  { label: "Max Drawdown", value: "-6.21%", delta: "Below 8% target", trend: "down" as const },
  { label: "Risk Score", value: "32 / 100", delta: "Moderate", trend: "flat" as const },
];

// 60 points of equity curve
export const equityCurve = Array.from({ length: 60 }, (_, i) => {
  const base = 200_000;
  const drift = i * 820;
  const noise = Math.sin(i / 4) * 2400 + Math.cos(i / 7) * 1800;
  return {
    t: `D${i + 1}`,
    equity: Math.round(base + drift + noise),
    benchmark: Math.round(base + i * 540 + Math.sin(i / 5) * 1200),
  };
});

export const btcSeries = Array.from({ length: 80 }, (_, i) => {
  const base = 68000 + i * 50;
  const wobble = Math.sin(i / 3) * 900 + Math.cos(i / 8) * 1400;
  return { t: i, price: Math.round(base + wobble) };
});

export const xauSeries = Array.from({ length: 80 }, (_, i) => {
  const base = 2310 + i * 1.1;
  const wobble = Math.sin(i / 4) * 18 + Math.cos(i / 9) * 12;
  return { t: i, price: +(base + wobble).toFixed(2) };
});

export const monthlyReturns = [
  { m: "Jan", r: 3.2 }, { m: "Feb", r: -1.4 }, { m: "Mar", r: 5.1 },
  { m: "Apr", r: 2.8 }, { m: "May", r: 4.6 }, { m: "Jun", r: -2.1 },
  { m: "Jul", r: 6.3 }, { m: "Aug", r: 1.7 }, { m: "Sep", r: 3.9 },
  { m: "Oct", r: 4.2 }, { m: "Nov", r: -0.8 }, { m: "Dec", r: 5.7 },
];

export const signals = [
  {
    id: "SG-1042", side: "BUY" as const, asset: "BTC/USD",
    entry: 71200, sl: 70100, tp: 73800,
    confidence: 87, risk: 28, time: "12m ago",
    strategy: "EMA Crossover", reason: "Bullish 21/55 EMA cross with rising volume and reclaim of 70.5k resistance.",
  },
  {
    id: "SG-1041", side: "SELL" as const, asset: "XAU/USD",
    entry: 2388, sl: 2402, tp: 2356,
    confidence: 74, risk: 35, time: "34m ago",
    strategy: "RSI Reversal", reason: "Bearish RSI divergence at 71 with rejection at daily supply zone.",
  },
  {
    id: "SG-1040", side: "BUY" as const, asset: "BTC/USD",
    entry: 70850, sl: 69900, tp: 72900,
    confidence: 81, risk: 31, time: "1h ago",
    strategy: "Breakout", reason: "Ascending triangle breakout on 4H with volume confirmation.",
  },
  {
    id: "SG-1039", side: "SELL" as const, asset: "BTC/USD",
    entry: 72100, sl: 73000, tp: 70200,
    confidence: 62, risk: 44, time: "2h ago",
    strategy: "Trend Following", reason: "Failed continuation above 72k; lower-high structure forming.",
  },
  {
    id: "SG-1038", side: "BUY" as const, asset: "XAU/USD",
    entry: 2372, sl: 2360, tp: 2398,
    confidence: 79, risk: 26, time: "3h ago",
    strategy: "Price Action", reason: "Pin-bar rejection at weekly demand with FOMC tailwind.",
  },
];

export const openPositions = [
  { id: "P-201", asset: "BTC/USD", side: "LONG", size: 0.45, entry: 70980, mark: 71834, pnl: 384.30, pnlPct: 1.20, strategy: "Breakout" },
  { id: "P-202", asset: "XAU/USD", side: "SHORT", size: 12, entry: 2392, mark: 2384.55, pnl: 89.40, pnlPct: 0.31, strategy: "RSI Reversal" },
  { id: "P-203", asset: "BTC/USD", side: "LONG", size: 0.25, entry: 71400, mark: 71834, pnl: 108.50, pnlPct: 0.61, strategy: "EMA Crossover" },
  { id: "P-204", asset: "BTC/USD", side: "SHORT", size: 0.15, entry: 72050, mark: 71834, pnl: 32.40, pnlPct: 0.30, strategy: "Trend Following" },
];

export const closedTrades = [
  { id: "T-9012", asset: "BTC/USD", side: "LONG", entry: 68200, exit: 70450, qty: 0.5, pnl: 1125, duration: "1d 4h", strategy: "Breakout", outcome: "WIN", notes: "Clean breakout, trailed to target." },
  { id: "T-9011", asset: "XAU/USD", side: "SHORT", entry: 2410, exit: 2382, qty: 10, pnl: 280, duration: "8h", strategy: "RSI Reversal", outcome: "WIN", notes: "Caught divergence top." },
  { id: "T-9010", asset: "BTC/USD", side: "LONG", entry: 71800, exit: 71200, qty: 0.3, pnl: -180, duration: "3h", strategy: "EMA Crossover", outcome: "LOSS", notes: "Stop hit on news spike." },
  { id: "T-9009", asset: "BTC/USD", side: "SHORT", entry: 72500, exit: 70900, qty: 0.2, pnl: 320, duration: "1d", strategy: "Trend Following", outcome: "WIN", notes: "Followed daily trend down." },
  { id: "T-9008", asset: "XAU/USD", side: "LONG", entry: 2355, exit: 2348, qty: 8, pnl: -56, duration: "5h", strategy: "Price Action", outcome: "LOSS", notes: "Demand zone failed." },
  { id: "T-9007", asset: "BTC/USD", side: "LONG", entry: 67800, exit: 70100, qty: 0.4, pnl: 920, duration: "2d", strategy: "Breakout", outcome: "WIN", notes: "Strong continuation move." },
];

export const strategies = [
  { name: "EMA Crossover", status: "Active", winRate: 64.2, profitFactor: 1.82, drawdown: -5.4, signals: 142, pnl: 8420 },
  { name: "RSI Reversal", status: "Active", winRate: 71.5, profitFactor: 2.14, drawdown: -3.8, signals: 98, pnl: 11240 },
  { name: "Breakout", status: "Active", winRate: 58.9, profitFactor: 1.96, drawdown: -7.1, signals: 76, pnl: 9180 },
  { name: "Trend Following", status: "Paused", winRate: 52.3, profitFactor: 1.41, drawdown: -9.2, signals: 64, pnl: 3210 },
  { name: "Price Action", status: "Active", winRate: 66.8, profitFactor: 1.78, drawdown: -4.9, signals: 110, pnl: 7640 },
];

export const aiInsights = {
  sentiment: "Cautiously bullish",
  sentimentScore: 68,
  summary:
    "BTC continues to consolidate above the 70k psychological level after reclaiming the 21-day EMA. Spot ETF inflows turned net-positive yesterday ($284M) and funding rates remain neutral, suggesting healthy positioning. Gold is range-bound ahead of the FOMC minutes; DXY softness offers a mild tailwind.",
  events: [
    { time: "14:30 UTC", title: "US Core PCE m/m", impact: "High" },
    { time: "18:00 UTC", title: "FOMC Minutes", impact: "High" },
    { time: "Tomorrow", title: "Powell speech — Jackson Hole", impact: "Medium" },
  ],
  risks: [
    "Elevated implied volatility on BTC weeklies (DVOL 58).",
    "Liquidity thin into Asia session — expect wider spreads.",
    "Geopolitical headline risk supports gold downside hedges.",
  ],
  recommendations: [
    "Maintain 60% allocation to active BTC longs above 70.5k.",
    "Trim XAU shorts ahead of FOMC; tighten stops to 2395.",
    "Keep risk per trade ≤ 0.75% portfolio while VIX > 18.",
  ],
};

export const notifications = [
  { id: 1, type: "signal", title: "New BUY signal: BTC/USD", body: "EMA Crossover · 87% confidence", time: "12m" },
  { id: 2, type: "trade", title: "Position closed: BTC-LONG", body: "+$1,125.00 · Breakout strategy", time: "1h" },
  { id: 3, type: "risk", title: "Drawdown alert", body: "Strategy Trend Following hit -7.2% DD", time: "3h" },
  { id: 4, type: "system", title: "Daily report ready", body: "Performance snapshot for Tuesday", time: "8h" },
  { id: 5, type: "signal", title: "New SELL signal: XAU/USD", body: "RSI Reversal · 74% confidence", time: "1d" },
];
