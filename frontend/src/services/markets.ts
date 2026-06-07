import { loadState } from "./state";

export interface OrderBookItem {
  price: number;
  size: number;
  total: number;
}

export interface MarketMetrics {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  volume: string;
  volatility: number;
  healthScore: number; // 0 to 100
  trend: "BULLISH" | "BEARISH" | "NEUTRAL";
  history: { time: string; price: number; volume: number }[];
  orderBook: {
    bids: OrderBookItem[];
    asks: OrderBookItem[];
  };
}

export function getMarketMetrics(symbol: "BTC" | "XAU/USD"): MarketMetrics {
  const state = loadState();
  const isBtc = symbol === "BTC";

  const currentPrice = isBtc ? state.btcPrice : state.xauPrice;
  const initialBase = isBtc ? 67100 : 2335;
  const change = currentPrice - initialBase;
  const changePercent = (change / initialBase) * 100;

  const high = isBtc ? Math.max(...state.btcHistory, 68500) : Math.max(...state.xauHistory, 2355);
  const low = isBtc ? Math.min(...state.btcHistory, 66800) : Math.min(...state.xauHistory, 2320);
  const volumeStr = isBtc ? "42.8B" : "18.4B";
  const volatilityVal = isBtc ? 3.8 : 1.9;
  const healthScore = isBtc ? 74 : 82;
  const trend = changePercent > 0.5 ? "BULLISH" : changePercent < -0.5 ? "BEARISH" : "NEUTRAL";

  // Build history series
  const historyPrices = isBtc ? state.btcHistory : state.xauHistory;
  const history = historyPrices.map((p, idx) => {
    const date = new Date(Date.now() - (10 - idx) * 5 * 60 * 1000);
    return {
      time: date.toLocaleTimeString(undefined, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      price: p,
      volume: Math.round(150 + Math.random() * 300),
    };
  });

  // Generate dynamic order book
  const bids: OrderBookItem[] = [];
  const asks: OrderBookItem[] = [];
  const spread = isBtc ? 5 : 0.25;
  const tickSize = isBtc ? 10 : 0.5;

  let bidAccum = 0;
  let askAccum = 0;

  for (let i = 1; i <= 8; i++) {
    const bidPrice = Number((currentPrice - spread / 2 - i * tickSize).toFixed(2));
    const bidSize = Number(
      (Math.random() * (isBtc ? 2.5 : 120) + (isBtc ? 0.2 : 15)).toFixed(isBtc ? 3 : 1),
    );
    bidAccum += bidSize;
    bids.push({ price: bidPrice, size: bidSize, total: Number(bidAccum.toFixed(isBtc ? 3 : 1)) });

    const askPrice = Number((currentPrice + spread / 2 + i * tickSize).toFixed(2));
    const askSize = Number(
      (Math.random() * (isBtc ? 2.5 : 120) + (isBtc ? 0.2 : 15)).toFixed(isBtc ? 3 : 1),
    );
    askAccum += askSize;
    asks.push({ price: askPrice, size: askSize, total: Number(askAccum.toFixed(isBtc ? 3 : 1)) });
  }

  return {
    symbol,
    name: isBtc ? "Bitcoin" : "Gold Spot / U.S. Dollar",
    price: currentPrice,
    change,
    changePercent,
    high,
    low,
    volume: volumeStr,
    volatility: volatilityVal,
    healthScore,
    trend,
    history,
    orderBook: { bids, asks },
  };
}
