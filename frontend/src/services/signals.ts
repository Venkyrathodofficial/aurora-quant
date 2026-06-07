export interface TradingSignal {
  id: string;
  side: "BUY" | "SELL";
  asset: "BTC" | "XAU/USD";
  entry: number;
  stopLoss: number;
  takeProfit: number;
  confidence: number; // 0 to 100
  riskScore: number; // 1 to 5
  strategy: string;
  reasoning: string;
  timestamp: string;
  status: "ACTIVE" | "TRIGGERED" | "EXPIRED";
}

const STATIC_SIGNALS: TradingSignal[] = [
  {
    id: "sig-101",
    side: "BUY",
    asset: "BTC",
    entry: 67900.0,
    stopLoss: 66200.0,
    takeProfit: 71200.0,
    confidence: 88,
    riskScore: 2,
    strategy: "EMA Crossover",
    reasoning:
      "The 4-hour exponential moving average crossover has triggered a bullish confirmation signal. Concurrently, volume profile shows thick buying support above the $66.5k local pivot point. The target is set near macro range resistance.",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    status: "ACTIVE",
  },
  {
    id: "sig-102",
    side: "SELL",
    asset: "XAU/USD",
    entry: 2345.5,
    stopLoss: 2362.0,
    takeProfit: 2312.0,
    confidence: 76,
    riskScore: 3,
    strategy: "RSI Reversal",
    reasoning:
      "Gold has entered an overbought channel on hourly indicators with an RSI reading above 78. A bearish engulfing candle has completed on the 30-minute timeframe, signaling local exhaustion and expected pullback toward intermediate dynamic support.",
    timestamp: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    status: "ACTIVE",
  },
  {
    id: "sig-103",
    side: "BUY",
    asset: "BTC",
    entry: 67300.0,
    stopLoss: 65900.0,
    takeProfit: 69800.0,
    confidence: 81,
    riskScore: 2,
    strategy: "Trend Following",
    reasoning:
      "The ADX strength index is climbing past 28, indicating strong directional impulse. Price is consolidating in a high-bullish flag pattern above the 50-period EMA, offering high-reward entry with tight stop levels.",
    timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    status: "TRIGGERED",
  },
  {
    id: "sig-104",
    side: "SELL",
    asset: "BTC",
    entry: 68600.0,
    stopLoss: 69800.0,
    takeProfit: 66000.0,
    confidence: 62,
    riskScore: 4,
    strategy: "Breakout",
    reasoning:
      "False breakout observed above the upper boundary of the consolidation channel. Rejections at $68.8k indicate sellers defending block orders. Expected pullback to sweep range lows.",
    timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    status: "EXPIRED",
  },
  {
    id: "sig-105",
    side: "BUY",
    asset: "XAU/USD",
    entry: 2320.0,
    stopLoss: 2305.0,
    takeProfit: 2355.0,
    confidence: 90,
    riskScore: 1,
    strategy: "Price Action",
    reasoning:
      "Double bottom liquidity sweep completed near the $2315 support region. High volume bullish wick indicates institutional buying demand. Highly favorable risk-to-reward ratio.",
    timestamp: new Date(Date.now() - 14 * 3600 * 1000).toISOString(),
    status: "TRIGGERED",
  },
];

export function getTradingSignals(filterAsset?: "BTC" | "XAU/USD"): TradingSignal[] {
  if (filterAsset) {
    return STATIC_SIGNALS.filter((s) => s.asset === filterAsset);
  }
  return STATIC_SIGNALS;
}
