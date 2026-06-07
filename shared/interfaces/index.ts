export interface Position {
  id: string;
  asset: "BTC" | "XAU/USD";
  side: "BUY" | "SELL";
  entryPrice: number;
  currentPrice: number;
  size: number;
  stopLoss?: number;
  takeProfit?: number;
  timestamp: string;
  pnl: number;
  pnlPercent: number;
}

export interface ClosedTrade {
  id: string;
  asset: "BTC" | "XAU/USD";
  side: "BUY" | "SELL";
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  pnlPercent: number;
  entryTime: string;
  exitTime: string;
  strategy: string;
  outcome: "WIN" | "LOSS";
}

export interface JournalEntry {
  id: string;
  asset: "BTC" | "XAU/USD";
  side: "BUY" | "SELL";
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  duration: string;
  strategy: string;
  notes: string;
  outcome: "WIN" | "LOSS";
  analysis: string;
  timestamp: string;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  winRate: number;
  profitFactor: number;
  drawdown: number;
  tradeCount: number;
  pnl: number;
}

export interface Notification {
  id: string;
  type: "trade" | "signal" | "risk" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  high: number;
  low: number;
  volume: string;
  volatility: number;
  history: number[];
}

export interface AppState {
  portfolioValue: number;
  initialValue: number;
  cash: number;
  positions: Position[];
  closedTrades: ClosedTrade[];
  journal: JournalEntry[];
  strategies: Strategy[];
  notifications: Notification[];
  theme: "light" | "dark";
  btcPrice: number;
  xauPrice: number;
  btcHistory: number[];
  xauHistory: number[];
}
