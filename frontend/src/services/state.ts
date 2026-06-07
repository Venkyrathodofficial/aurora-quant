// Simulated Central Backend State Engine
// Manages mock database storage in localStorage for interactive dynamic behavior.

import { AppState, Position, ClosedTrade, JournalEntry, Strategy, Notification } from "../../../shared/interfaces";
export type { AppState, Position, ClosedTrade, JournalEntry, Strategy, Notification };

const DEFAULT_STATE: AppState = {
  portfolioValue: 124500.0,
  initialValue: 100000.0,
  cash: 45000.0,
  positions: [
    {
      id: "pos-1",
      asset: "BTC",
      side: "BUY",
      entryPrice: 67200.0,
      currentPrice: 68150.0,
      size: 0.85,
      stopLoss: 65500.0,
      takeProfit: 71000.0,
      timestamp: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
      pnl: 807.5,
      pnlPercent: 1.41,
    },
    {
      id: "pos-2",
      asset: "XAU/USD",
      side: "SELL",
      entryPrice: 2350.0,
      currentPrice: 2342.5,
      size: 40,
      stopLoss: 2370.0,
      takeProfit: 2310.0,
      timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
      pnl: 300.0,
      pnlPercent: 0.32,
    },
  ],
  closedTrades: [
    {
      id: "ct-1",
      asset: "BTC",
      side: "BUY",
      entryPrice: 66100.0,
      exitPrice: 68500.0,
      size: 0.5,
      pnl: 1200.0,
      pnlPercent: 3.63,
      entryTime: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
      exitTime: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
      strategy: "EMA Crossover",
      outcome: "WIN",
    },
    {
      id: "ct-2",
      asset: "XAU/USD",
      side: "BUY",
      entryPrice: 2315.0,
      exitPrice: 2345.0,
      size: 50,
      pnl: 1500.0,
      pnlPercent: 1.3,
      entryTime: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
      exitTime: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
      strategy: "RSI Reversal",
      outcome: "WIN",
    },
    {
      id: "ct-3",
      asset: "BTC",
      side: "SELL",
      entryPrice: 69100.0,
      exitPrice: 69600.0,
      size: 1.0,
      pnl: -500.0,
      pnlPercent: -0.72,
      entryTime: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
      exitTime: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
      strategy: "Breakout",
      outcome: "LOSS",
    },
  ],
  journal: [
    {
      id: "j-1",
      asset: "BTC",
      side: "BUY",
      entryPrice: 66100.0,
      exitPrice: 68500.0,
      size: 0.5,
      pnl: 1200.0,
      duration: "24h 00m",
      strategy: "EMA Crossover",
      notes:
        "Followed the 4H 21-EMA and 50-EMA bullish crossover. Solid confirmation from MACD histogram turning positive. Exit triggered at overhead key resistance of $68.5k.",
      outcome: "WIN",
      analysis:
        "Excellent execution. Entry was patient, letting the candle close on the 4H chart. No emotional exits, let it run to the Take Profit zone.",
      timestamp: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
    },
    {
      id: "j-2",
      asset: "XAU/USD",
      side: "BUY",
      entryPrice: 2315.0,
      exitPrice: 2345.0,
      size: 50,
      pnl: 1500.0,
      duration: "22h 30m",
      strategy: "RSI Reversal",
      notes:
        "Gold was deeply oversold on the 1H chart with a reading of 22 on the RSI. Bullish divergence formed on the 15-minute timeframe. Bought near the local support floor.",
      outcome: "WIN",
      analysis:
        "High probability setup. Gold responded extremely fast to the oversold region. Profit taken near 1H supply zone.",
      timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
    },
    {
      id: "j-3",
      asset: "BTC",
      side: "SELL",
      entryPrice: 69100.0,
      exitPrice: 69600.0,
      size: 1.0,
      pnl: -500.0,
      duration: "4h 15m",
      strategy: "Breakout",
      notes:
        "Attempted a short on what looked like a false breakout above $69k. Price reversed quickly as demand stepped in, prompting my stop loss at $69.6k.",
      outcome: "LOSS",
      analysis:
        "Cut the loss quickly according to risk limits. However, entry was slightly rushed before verifying standard structural exhaustion.",
      timestamp: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
    },
  ],
  strategies: [
    {
      id: "strat-1",
      name: "EMA Crossover",
      description:
        "Detects golden cross / death cross structures on 1H/4H timeframes using exponential moving averages.",
      isActive: true,
      winRate: 64.2,
      profitFactor: 2.1,
      drawdown: 4.8,
      tradeCount: 142,
      pnl: 18450.0,
    },
    {
      id: "strat-2",
      name: "RSI Reversal",
      description:
        "Identifies extreme overbought (>75) and oversold (<25) conditions with price divergence indicators.",
      isActive: true,
      winRate: 58.7,
      profitFactor: 1.8,
      drawdown: 6.2,
      tradeCount: 98,
      pnl: 12100.0,
    },
    {
      id: "strat-3",
      name: "Breakout",
      description:
        "Enters on strong volume expansions breaking out of consolidating consolidation boxes or local pivots.",
      isActive: true,
      winRate: 52.1,
      profitFactor: 1.4,
      drawdown: 8.5,
      tradeCount: 175,
      pnl: 6500.0,
    },
    {
      id: "strat-4",
      name: "Trend Following",
      description:
        "Applies multi-timeframe analysis to ride strong macro movements using ADX indicators.",
      isActive: false,
      winRate: 61.3,
      profitFactor: 2.3,
      drawdown: 3.5,
      tradeCount: 64,
      pnl: 9200.0,
    },
    {
      id: "strat-5",
      name: "Price Action",
      description:
        "Relies on candlestick pattern signatures, horizontal supply/demand grids, and liquidity pools.",
      isActive: true,
      winRate: 65.0,
      profitFactor: 2.5,
      drawdown: 5.1,
      tradeCount: 40,
      pnl: 11800.0,
    },
  ],
  notifications: [
    {
      id: "not-1",
      type: "signal",
      title: "New Bullish Signal",
      message: "RSI Reversal indicates XAU/USD oversold on 30m. Entry recommended near $2340.00.",
      timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: "not-2",
      type: "trade",
      title: "Position Updated",
      message: "BTC BUY size 0.85 P&L has increased past +$800.00.",
      timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: "not-3",
      type: "risk",
      title: "Macro Risk Alert",
      message:
        "Upcoming FOMC economic release in 2 hours. Spreads might widen, margin requirements increased.",
      timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      read: true,
    },
    {
      id: "not-4",
      type: "system",
      title: "Backup Complete",
      message: "All paper trading records successfully archived on local instance.",
      timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      read: true,
    },
  ],
  theme: "dark",
  btcPrice: 68150.0,
  xauPrice: 2342.5,
  btcHistory: [67100, 67250, 67050, 67400, 67300, 67600, 67500, 67800, 67700, 67950, 68150],
  xauHistory: [2335, 2338, 2336, 2340, 2339, 2344, 2342, 2345, 2341, 2343, 2342.5],
};

const KEY = "ca_quant_app_state";

export function loadState(): AppState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const data = localStorage.getItem(KEY);
    if (!data) {
      localStorage.setItem(KEY, JSON.stringify(DEFAULT_STATE));
      return DEFAULT_STATE;
    }
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_STATE;
  }
}

export function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    // Dispatch custom event to notify components of state updates
    window.dispatchEvent(new Event("ca_quant_state_changed"));
  } catch (e) {
    console.error("Failed to save state to localStorage", e);
  }
}

// Global price simulation interval to make the charts/KPIs tick dynamically
if (typeof window !== "undefined") {
  setInterval(() => {
    const state = loadState();
    // Simulate slight price movements
    const btcDelta = (Math.random() - 0.495) * 80; // slightly upward bias
    const xauDelta = (Math.random() - 0.498) * 2.5;

    state.btcPrice = Number((state.btcPrice + btcDelta).toFixed(2));
    state.xauPrice = Number((state.xauPrice + xauDelta).toFixed(2));

    state.btcHistory = [...state.btcHistory.slice(1), state.btcPrice];
    state.xauHistory = [...state.xauHistory.slice(1), state.xauPrice];

    // Update active open positions
    state.positions = state.positions.map((pos) => {
      const current = pos.asset === "BTC" ? state.btcPrice : state.xauPrice;
      const sizeMultiplier = pos.asset === "BTC" ? 1 : 1; // size is direct units
      const direction = pos.side === "BUY" ? 1 : -1;

      const pnl = (current - pos.entryPrice) * pos.size * direction;
      const pnlPercent = ((current - pos.entryPrice) / pos.entryPrice) * 100 * direction;

      return {
        ...pos,
        currentPrice: current,
        pnl: Number(pnl.toFixed(2)),
        pnlPercent: Number(pnlPercent.toFixed(2)),
      };
    });

    // Recalculate portfolio value based on cash + position PNL
    const totalPnl = state.positions.reduce((acc, pos) => acc + pos.pnl, 0);
    state.portfolioValue = Number((state.cash + totalPnl).toFixed(2));

    saveState(state);
  }, 4000);
}
