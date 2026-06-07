import React, { useState, useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import { getJournalEntries, addJournalEntry, updateJournalNotes } from "@/services/journal";
import {
  BookOpen,
  Calendar,
  Edit3,
  Grid,
  List,
  Plus,
  Search,
  Trash2,
  X,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  BarChart2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function TradeJournalView() {
  const state = useBackend();
  const entries = useMemo(() => getJournalEntries(), [state]);

  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  // Modals / Inputs
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [asset, setAsset] = useState<"BTC" | "XAU/USD">("BTC");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [entryPrice, setEntryPrice] = useState("");
  const [exitPrice, setExitPrice] = useState("");
  const [size, setSize] = useState("");
  const [strategy, setStrategy] = useState("EMA Crossover");
  const [notes, setNotes] = useState("");

  const filteredEntries = useMemo(() => {
    return entries.filter((e) => {
      const term = searchTerm.toLowerCase();
      return (
        e.asset.toLowerCase().includes(term) ||
        e.strategy.toLowerCase().includes(term) ||
        e.notes.toLowerCase().includes(term)
      );
    });
  }, [entries, searchTerm]);

  const selectedEntry = useMemo(() => {
    return entries.find((e) => e.id === selectedEntryId) || null;
  }, [entries, selectedEntryId]);

  const handleAddEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const entry = parseFloat(entryPrice);
    const exit = parseFloat(exitPrice);
    const orderSize = parseFloat(size);

    if (isNaN(entry) || isNaN(exit) || isNaN(orderSize)) {
      toast.error("Please enter valid numerical parameters");
      return;
    }

    const res = addJournalEntry({
      asset,
      side,
      entryPrice: entry,
      exitPrice: exit,
      size: orderSize,
      strategy,
      notes,
    });

    if (res.success) {
      toast.success("Journal log added successfully");
      setIsAddOpen(false);
      // reset form
      setEntryPrice("");
      setExitPrice("");
      setSize("");
      setNotes("");
    }
  };

  const handleNotesUpdate = (id: string, updatedNotes: string) => {
    updateJournalNotes(id, updatedNotes);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Trade Journal</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Maintain audit logs of previous quantitative trades
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Add journal button */}
          <button
            onClick={() => setIsAddOpen(true)}
            className="inline-flex items-center justify-center glossy-button rounded-lg px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-all gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> Log Custom Trade
          </button>
        </div>
      </div>

      {/* Search and Layout toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground/60" />
          <input
            type="text"
            placeholder="Filter by asset, strategy, or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg glass-card pl-9 pr-4 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-muted-foreground font-semibold">Layout:</span>
          <div className="inline-flex rounded-lg bg-accent/60 p-0.5 border border-border/40">
            <button
              onClick={() => setViewMode("table")}
              className={cn(
                "p-1.5 rounded transition-all",
                viewMode === "table"
                  ? "glass-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              <List className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setViewMode("card")}
              className={cn(
                "p-1.5 rounded transition-all",
                viewMode === "card" ? "glass-card text-foreground shadow-sm" : "text-muted-foreground",
              )}
            >
              <Grid className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area: Table / Card Grid + Side Drawer */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground glass-card">
              <BookOpen className="h-8 w-8 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-sm font-semibold">No journal entries logged</p>
              <p className="text-xs mt-1">Use the "Log Custom Trade" action to create a new log.</p>
            </div>
          ) : viewMode === "table" ? (
            /* Table View */
            <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/80 bg-accent/20">
                    <tr>
                      <th className="text-left py-2.5 px-4">Asset</th>
                      <th className="text-left py-2.5 px-2">Side</th>
                      <th className="text-right py-2.5 px-2">Size</th>
                      <th className="text-right py-2.5 px-2">Entry</th>
                      <th className="text-right py-2.5 px-2">Exit</th>
                      <th className="text-right py-2.5 px-2">PnL</th>
                      <th className="text-left py-2.5 px-4 pl-6">Strategy</th>
                      <th className="text-right py-2.5 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    {filteredEntries.map((e) => (
                      <tr
                        key={e.id}
                        onClick={() => setSelectedEntryId(e.id)}
                        className={cn(
                          "hover:bg-accent/40 cursor-pointer transition-colors",
                          selectedEntryId === e.id ? "bg-accent/60 font-semibold" : "",
                        )}
                      >
                        <td className="py-3 px-4 font-bold text-foreground text-left">{e.asset}</td>
                        <td className="py-3 px-2 text-left">
                          <span
                            className={cn(
                              "px-1 rounded text-[9px] font-bold",
                              e.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                            )}
                          >
                            {e.side}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right tabular text-foreground">{e.size}</td>
                        <td className="py-3 px-2 text-right tabular">
                          ${e.entryPrice.toLocaleString()}
                        </td>
                        <td className="py-3 px-2 text-right tabular">
                          ${e.exitPrice.toLocaleString()}
                        </td>
                        <td
                          className={cn(
                            "py-3 px-2 text-right tabular font-bold",
                            e.pnl >= 0 ? "text-bull" : "text-bear",
                          )}
                        >
                          {e.pnl >= 0 ? "+" : ""}${e.pnl.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 pl-6 text-left text-muted-foreground">
                          {e.strategy}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedEntryId(e.id);
                            }}
                            className="text-primary hover:underline text-[10px] font-bold inline-flex items-center gap-0.5"
                          >
                            Inspect <ChevronRight className="h-3 w-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Card View */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredEntries.map((e) => (
                <div
                  key={e.id}
                  onClick={() => setSelectedEntryId(e.id)}
                  className={cn(
                    "rounded-xl border glass-card p-4 shadow-sm hover:shadow-md transition-all cursor-pointer",
                    selectedEntryId === e.id
                      ? "border-primary ring-1 ring-primary/20 bg-accent/30"
                      : "border-border/60",
                  )}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-sm text-foreground block">{e.asset}</span>
                      <span className="text-[10px] text-muted-foreground">{e.strategy}</span>
                    </div>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded text-[9px] font-bold font-mono",
                        e.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                      )}
                    >
                      {e.side}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] border-y border-border/40 py-2 font-mono text-muted-foreground">
                    <div>
                      Entry:{" "}
                      <span className="font-bold text-foreground">
                        ${e.entryPrice.toLocaleString()}
                      </span>
                    </div>
                    <div>
                      Exit:{" "}
                      <span className="font-bold text-foreground">
                        ${e.exitPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold tabular",
                        e.pnl >= 0 ? "text-bull" : "text-bear",
                      )}
                    >
                      {e.pnl >= 0 ? "+" : ""}${e.pnl.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-mono">
                      <Calendar className="h-3 w-3" /> {new Date(e.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Side Detail Drawer */}
        {selectedEntry && (
          <div className="w-full lg:w-80 glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4 h-fit shrink-0">
            <div className="flex justify-between items-start pb-2 border-b border-border/50">
              <div>
                <h3 className="text-sm font-bold text-foreground">Trade Audit Profile</h3>
                <span className="text-[10px] text-muted-foreground font-mono">
                  ID: #{selectedEntry.id}
                </span>
              </div>
              <button
                onClick={() => setSelectedEntryId(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-accent/40 rounded border border-border/30 p-2 text-center">
                <span className="text-[9px] uppercase font-bold text-muted-foreground">
                  Duration
                </span>
                <span className="block font-mono font-bold text-foreground mt-0.5">
                  {selectedEntry.duration}
                </span>
              </div>
              <div className="bg-accent/40 rounded border border-border/30 p-2 text-center">
                <span className="text-[9px] uppercase font-bold text-muted-foreground">
                  Outcome
                </span>
                <span
                  className={cn(
                    "block font-mono font-bold mt-0.5",
                    selectedEntry.outcome === "WIN" ? "text-bull" : "text-bear",
                  )}
                >
                  {selectedEntry.outcome}
                </span>
              </div>
            </div>

            {/* Editable notes */}
            <div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1 mb-1">
                <Edit3 className="h-3 w-3" /> Trader's Notes
              </span>
              <textarea
                value={selectedEntry.notes}
                onChange={(e) => handleNotesUpdate(selectedEntry.id, e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-border bg-background/50 p-2.5 text-xs text-foreground focus:ring-1 focus:ring-primary outline-none"
              />
            </div>

            {/* AI post mortem */}
            <div className="bg-background border border-border/50 rounded-lg p-3 text-xs leading-relaxed text-muted-foreground relative">
              <div className="flex items-center gap-1.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary shrink-0 animate-pulse" /> AI
                Post-Mortem Analysis
              </div>
              {selectedEntry.analysis}
            </div>
          </div>
        )}
      </div>

      {/* Add Entry Modal Overlay */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-6 shadow-elevated text-xs relative">
            <button
              onClick={() => setIsAddOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-sm font-bold text-foreground mb-4">Log Completed Execution</h3>

            <form onSubmit={handleAddEntrySubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Asset
                  </label>
                  <select
                    value={asset}
                    onChange={(e) => setAsset(e.target.value as "BTC" | "XAU/USD")}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="BTC">BTC/USD</option>
                    <option value="XAU/USD">XAU/USD</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Direction
                  </label>
                  <select
                    value={side}
                    onChange={(e) => setSide(e.target.value as "BUY" | "SELL")}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                  >
                    <option value="BUY">BUY / LONG</option>
                    <option value="SELL">SELL / SHORT</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Entry Price
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={entryPrice}
                    onChange={(e) => setEntryPrice(e.target.value)}
                    placeholder="e.g. 68000"
                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Exit Price
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={exitPrice}
                    onChange={(e) => setExitPrice(e.target.value)}
                    placeholder="e.g. 69000"
                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Size
                  </label>
                  <input
                    type="number"
                    step="any"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder="e.g. 0.8"
                    className="w-full rounded-lg border border-border bg-background px-3 py-1.5 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                  Applied Strategy
                </label>
                <select
                  value={strategy}
                  onChange={(e) => setStrategy(e.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                >
                  <option value="EMA Crossover">EMA Crossover</option>
                  <option value="RSI Reversal">RSI Reversal</option>
                  <option value="Breakout">Breakout</option>
                  <option value="Trend Following">Trend Following</option>
                  <option value="Price Action">Price Action</option>
                  <option value="Manual Trading">Manual Trading</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                  Trade Journal Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Record trade setups, psychological indicators, and context..."
                  rows={4}
                  className="w-full rounded-lg border border-border bg-background p-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all shadow-sm"
              >
                Commit to Journal Logs
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
