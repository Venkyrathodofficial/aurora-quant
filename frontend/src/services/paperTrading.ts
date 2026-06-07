import { loadState, saveState, Position, ClosedTrade, Notification, JournalEntry } from "./state";

export function getPaperPortfolio() {
  const state = loadState();
  const totalOpenPnl = state.positions.reduce((acc, p) => acc + p.pnl, 0);
  const totalClosedPnl = state.closedTrades.reduce((acc, t) => acc + t.pnl, 0);

  // Calculate stats
  const totalClosed = state.closedTrades.length;
  const wins = state.closedTrades.filter((t) => t.outcome === "WIN").length;
  const winRate = totalClosed > 0 ? Number(((wins / totalClosed) * 100).toFixed(1)) : 66.7;

  return {
    portfolioValue: state.portfolioValue,
    initialValue: state.initialValue,
    cash: state.cash,
    openPnl: Number(totalOpenPnl.toFixed(2)),
    closedPnl: Number(totalClosedPnl.toFixed(2)),
    winRate,
    openPositions: state.positions,
    closedTrades: state.closedTrades,
  };
}

export function placePaperOrder(params: {
  asset: "BTC" | "XAU/USD";
  side: "BUY" | "SELL";
  size: number;
  stopLoss?: number;
  takeProfit?: number;
}): { success: boolean; error?: string } {
  const state = loadState();

  const currentPrice = params.asset === "BTC" ? state.btcPrice : state.xauPrice;
  const totalCost = currentPrice * params.size;

  if (params.side === "BUY" && state.cash < 500) {
    return { success: false, error: "Insufficient mock cash balance to open position" };
  }

  // Create new position
  const newPos: Position = {
    id: "pos-" + Math.random().toString(36).substring(2, 9),
    asset: params.asset,
    side: params.side,
    entryPrice: currentPrice,
    currentPrice,
    size: params.size,
    stopLoss: params.stopLoss,
    takeProfit: params.takeProfit,
    timestamp: new Date().toISOString(),
    pnl: 0,
    pnlPercent: 0,
  };

  // Add alert notification
  const newNotification: Notification = {
    id: "not-" + Math.random().toString(36).substring(2, 9),
    type: "trade",
    title: `Order Executed: ${params.side}`,
    message: `${params.side} ${params.size} ${params.asset} at $${currentPrice.toLocaleString()}`,
    timestamp: new Date().toISOString(),
    read: false,
  };

  state.positions = [newPos, ...state.positions];
  state.notifications = [newNotification, ...state.notifications];

  saveState(state);
  return { success: true };
}

export function closePaperPosition(id: string): { success: boolean; error?: string } {
  const state = loadState();
  const positionIndex = state.positions.findIndex((p) => p.id === id);

  if (positionIndex === -1) {
    return { success: false, error: "Position not found" };
  }

  const pos = state.positions[positionIndex];

  // Create closed trade record
  const closed: ClosedTrade = {
    id: "ct-" + Math.random().toString(36).substring(2, 9),
    asset: pos.asset,
    side: pos.side,
    entryPrice: pos.entryPrice,
    exitPrice: pos.currentPrice,
    size: pos.size,
    pnl: pos.pnl,
    pnlPercent: pos.pnlPercent,
    entryTime: pos.timestamp,
    exitTime: new Date().toISOString(),
    strategy: "Manual Trading",
    outcome: pos.pnl >= 0 ? "WIN" : "LOSS",
  };

  // Credit cash balance
  state.cash = Number((state.cash + pos.pnl).toFixed(2));

  // Remove open position and add to closed trades list
  state.positions = state.positions.filter((p) => p.id !== id);
  state.closedTrades = [closed, ...state.closedTrades];

  // Add journal entry automatically
  const durationMs = new Date().getTime() - new Date(pos.timestamp).getTime();
  const hours = Math.floor(durationMs / 3600000);
  const minutes = Math.floor((durationMs % 3600000) / 60000);
  const durationStr = `${hours}h ${minutes}m`;

  const newJournal: JournalEntry = {
    id: "j-" + Math.random().toString(36).substring(2, 9),
    asset: pos.asset,
    side: pos.side,
    entryPrice: pos.entryPrice,
    exitPrice: pos.currentPrice,
    size: pos.size,
    pnl: pos.pnl,
    duration: durationStr,
    strategy: "Manual Trading",
    notes: `Simulated paper position closed manually. Market price exited at $${pos.currentPrice.toLocaleString()}.`,
    outcome: pos.pnl >= 0 ? "WIN" : "LOSS",
    analysis:
      pos.pnl >= 0
        ? `Successfully executed close in profit. Captured ${pos.pnlPercent}% gain.`
        : `Closed in negative zone. Adhered to manual trailing limits. PnL: -$${Math.abs(pos.pnl)}.`,
    timestamp: new Date().toISOString(),
  };
  state.journal = [newJournal, ...state.journal];

  // Add alert notification
  const newNotification: Notification = {
    id: "not-" + Math.random().toString(36).substring(2, 9),
    type: "trade",
    title: `Position Closed`,
    message: `Closed ${pos.side} ${pos.asset} for P&L of ${pos.pnl >= 0 ? "+" : ""}$${pos.pnl.toLocaleString()}`,
    timestamp: new Date().toISOString(),
    read: false,
  };

  state.notifications = [newNotification, ...state.notifications];

  // Recalculate portfolio value
  const totalOpenPnl = state.positions.reduce((acc, p) => acc + p.pnl, 0);
  state.portfolioValue = Number((state.cash + totalOpenPnl).toFixed(2));

  saveState(state);
  return { success: true };
}
