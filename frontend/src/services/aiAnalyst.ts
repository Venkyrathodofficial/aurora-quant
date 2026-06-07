import { loadState } from "./state";

export interface AIRecommendation {
  asset: "BTC" | "XAU/USD";
  action: "BUY" | "SELL" | "HOLD";
  targetPrice: number;
  stopPrice: number;
  confidence: number;
  reasoning: string;
}

export interface EconomicEvent {
  time: string;
  event: string;
  impact: "HIGH" | "MEDIUM" | "LOW";
  previous: string;
  forecast: string;
}

export function getAiMarketSummary() {
  const state = loadState();
  const btcStatus =
    state.btcPrice > 67500 ? "accumulating in strength" : "retesting lower boundaries";
  const goldStatus =
    state.xauPrice > 2335 ? "consolidating above macro support" : "retesting psychological levels";

  return {
    summary: `Bitcoin is currently ${btcStatus} at $${state.btcPrice.toLocaleString()}, displaying a standard range expansion. Meanwhile, Spot Gold (XAU/USD) is ${goldStatus} at $${state.xauPrice.toLocaleString()}, responding to global macroeconomic yields. Technical structures suggest a bullish bias for BTC on mid-term timeframes, while Gold shows minor bearish divergence on 1H RSI, pointing to local consolidation before continuation.`,
    sentimentIndex: 68, // out of 100
    sentimentLabel: "Moderately Bullish",
    newsImpactScore: 7.2, // out of 10
    systemRiskLevel: "Low to Moderate",
  };
}

export function getEconomicEvents(): EconomicEvent[] {
  return [
    {
      time: "June 08, 18:00",
      event: "US CPI Core (MoM) inflation release",
      impact: "HIGH",
      previous: "0.3%",
      forecast: "0.2%",
    },
    {
      time: "June 10, 23:30",
      event: "FOMC Federal Funds Rate Decision",
      impact: "HIGH",
      previous: "5.50%",
      forecast: "5.50%",
    },
    {
      time: "June 11, 19:30",
      event: "US Initial Jobless Claims",
      impact: "MEDIUM",
      previous: "229K",
      forecast: "225K",
    },
    {
      time: "June 12, 17:30",
      event: "UK GDP (MoM) output indexes",
      impact: "LOW",
      previous: "0.4%",
      forecast: "0.2%",
    },
  ];
}

export function getAiRecommendations(): AIRecommendation[] {
  const state = loadState();
  return [
    {
      asset: "BTC",
      action: "BUY",
      targetPrice: 71500.0,
      stopPrice: 66800.0,
      confidence: 84,
      reasoning:
        "Strong dynamic support at 4H 100-EMA and rising order book bids in $67.5k range. High probability of breaking upper channel range toward $71.5k.",
    },
    {
      asset: "XAU/USD",
      action: "HOLD",
      targetPrice: 2380.0,
      stopPrice: 2315.0,
      confidence: 60,
      reasoning:
        "Gold is trading near equilibrium pivots. Suggest waiting for inflation data or yield volatility before committing to new heavy exposure.",
    },
  ];
}

export function queryAiAnalyst(userQuery: string): { response: string; timestamp: string } {
  const state = loadState();
  const query = userQuery.toLowerCase();

  let response = "";

  if (query.includes("btc") || query.includes("bitcoin")) {
    response = `My quantitative model reports a bullish setup for BTC/USD at $${state.btcPrice.toLocaleString()}. The 4H EMA structure shows a golden cross with rising volumes. Current support is solid at $67,200.00, and standard resistance sits at $68,900.00. I recommend looking for BUY entries on short-term pullbacks, keeping risk levels restricted below $66,500.00.`;
  } else if (query.includes("gold") || query.includes("xau") || query.includes("usd")) {
    response = `Gold (XAU/USD) is currently pricing at $${state.xauPrice.toLocaleString()}. We are observing low-volatility consolidation. On the 1H timeframe, RSI is neutral around 48. Upcoming CPI news in 24 hours will dictate momentum. Support is located at $2,315.00 and resistance is overhead at $2,360.00. Maintain HOLD stance.`;
  } else if (query.includes("risk") || query.includes("drawdown") || query.includes("portfolio")) {
    response = `The system risk profile is green (score: 28/100). The current portfolio value is $${state.portfolioValue.toLocaleString()} with a minor max drawdown of 3.4%. Outstanding paper trading positions consist of ${state.positions.length} active trades. Total risk-at-value exposure is well within normal limits.`;
  } else {
    response = `Welcome to CodeAurora Quant AI terminal. I am monitoring live feeds for BTC (current: $${state.btcPrice.toLocaleString()}) and Gold (current: $${state.xauPrice.toLocaleString()}). You can ask me for trading signals, risk metrics, or market outlooks. How can I assist you with your quantitative analysis today?`;
  }

  return {
    response,
    timestamp: new Date().toISOString(),
  };
}
