import { loadState, saveState, JournalEntry } from "./state";

export function getJournalEntries(): JournalEntry[] {
  const state = loadState();
  return state.journal;
}

export function addJournalEntry(params: {
  asset: "BTC" | "XAU/USD";
  side: "BUY" | "SELL";
  entryPrice: number;
  exitPrice: number;
  size: number;
  strategy: string;
  notes: string;
}): { success: boolean; error?: string } {
  const state = loadState();

  const direction = params.side === "BUY" ? 1 : -1;
  const pnl = (params.exitPrice - params.entryPrice) * params.size * direction;
  const outcome = pnl >= 0 ? "WIN" : "LOSS";

  // Mock duration
  const mockDuration = "3h 45m";

  // Mock AI summary
  const analysis =
    pnl >= 0
      ? `Strong performance on ${params.strategy}. Captured key extension from entry $${params.entryPrice.toLocaleString()}. Dynamic volume confirms bullish accumulation.`
      : `Stop loss hit on ${params.strategy}. Entry at $${params.entryPrice.toLocaleString()} lacked institutional confirmation wicks. Review support zones.`;

  const newEntry: JournalEntry = {
    id: "j-" + Math.random().toString(36).substring(2, 9),
    asset: params.asset,
    side: params.side,
    entryPrice: params.entryPrice,
    exitPrice: params.exitPrice,
    size: params.size,
    pnl: Number(pnl.toFixed(2)),
    duration: mockDuration,
    strategy: params.strategy,
    notes: params.notes,
    outcome,
    analysis,
    timestamp: new Date().toISOString(),
  };

  state.journal = [newEntry, ...state.journal];
  saveState(state);
  return { success: true };
}

export function updateJournalNotes(
  id: string,
  notes: string,
): { success: boolean; error?: string } {
  const state = loadState();
  const index = state.journal.findIndex((j) => j.id === id);
  if (index === -1) {
    return { success: false, error: "Journal entry not found" };
  }

  state.journal[index].notes = notes;
  saveState(state);
  return { success: true };
}
