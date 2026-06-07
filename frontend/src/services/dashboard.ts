import { loadState, Position, ClosedTrade } from "./state";

export interface DashboardStats {
  btcPrice: number;
  btcChangePct: number;
  xauPrice: number;
  xauChangePct: number;
  portfolioValue: number;
  portfolioChangePct: number;
  dailyPnl: number;
  weeklyPnl: number;
  monthlyPnl: number;
  openTradesCount: number;
  winRate: number;
  drawdown: number;
  riskScore: number;
}

export function getDashboardStats(): DashboardStats {
  const state = loadState();

  // Calculate win rate from closed trades
  const totalClosed = state.closedTrades.length;
  const wins = state.closedTrades.filter((t) => t.outcome === "WIN").length;
  const winRate = totalClosed > 0 ? Number(((wins / totalClosed) * 100).toFixed(1)) : 62.5;

  // Calculate simulated PnLs
  const totalPnl = state.positions.reduce((acc, pos) => acc + pos.pnl, 0);
  const dailyPnl = Number((totalPnl * 0.4).toFixed(2)); // mock split
  const weeklyPnl = Number(
    (state.closedTrades.reduce((acc, t) => acc + t.pnl, 0) + totalPnl * 0.9).toFixed(2),
  );
  const monthlyPnl = Number((weeklyPnl * 2.8).toFixed(2));

  // Trend percentages
  const btcChangePct = ((state.btcPrice - 67100) / 67100) * 100;
  const xauChangePct = ((state.xauPrice - 2335) / 2335) * 100;
  const portfolioChangePct =
    ((state.portfolioValue - state.initialValue) / state.initialValue) * 100;

  return {
    btcPrice: state.btcPrice,
    btcChangePct: Number(btcChangePct.toFixed(2)),
    xauPrice: state.xauPrice,
    xauChangePct: Number(xauChangePct.toFixed(2)),
    portfolioValue: state.portfolioValue,
    portfolioChangePct: Number(portfolioChangePct.toFixed(2)),
    dailyPnl,
    weeklyPnl,
    monthlyPnl,
    openTradesCount: state.positions.length,
    winRate,
    drawdown: 3.4, // standard low drawdown
    riskScore: 28, // out of 100
  };
}

export function getRecentSignals(limit = 4) {
  const state = loadState();
  // Simply return mock active signals
  return [
    {
      id: "sig-1",
      asset: "BTC" as const,
      side: "BUY" as const,
      entry: 68100,
      confidence: 88,
      strategy: "EMA Crossover",
      time: "10 mins ago",
    },
    {
      id: "sig-2",
      asset: "XAU/USD" as const,
      side: "SELL" as const,
      entry: 2345,
      confidence: 76,
      strategy: "RSI Reversal",
      time: "24 mins ago",
    },
    {
      id: "sig-3",
      asset: "BTC" as const,
      side: "SELL" as const,
      entry: 68350,
      confidence: 65,
      strategy: "Breakout",
      time: "2 hours ago",
    },
    {
      id: "sig-4",
      asset: "XAU/USD" as const,
      side: "BUY" as const,
      entry: 2338,
      confidence: 82,
      strategy: "Trend Following",
      time: "4 hours ago",
    },
  ].slice(0, limit);
}

export function getRecentTrades(limit = 4): ClosedTrade[] {
  const state = loadState();
  return [...state.closedTrades]
    .sort((a, b) => new Date(b.exitTime).getTime() - new Date(a.exitTime).getTime())
    .slice(0, limit);
}

export function getPortfolioEquityHistory() {
  // Generates smooth portfolio historical equity curve
  const state = loadState();
  const points = 15;
  const data = [];
  const baseValue = state.initialValue;

  for (let i = points - 1; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 3600 * 1000);
    const dateStr = date.toLocaleDateString(undefined, { month: "short", day: "numeric" });

    // Simulate gradual growth up to current portfolio value
    const progress = (points - 1 - i) / (points - 1);
    const trend = (state.portfolioValue - baseValue) * progress;
    // Add micro variations
    const noise = Math.sin(progress * Math.PI * 3) * 1200 + (Math.random() - 0.5) * 500;

    data.push({
      date: dateStr,
      portfolio: Math.round(baseValue + trend + noise),
      benchmark: Math.round(baseValue + trend * 0.7 + noise * 0.3),
    });
  }
  return data;
}
