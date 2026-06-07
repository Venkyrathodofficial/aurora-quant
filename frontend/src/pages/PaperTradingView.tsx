import React, { useState, useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import { getPaperPortfolio, placePaperOrder, closePaperPosition } from "@/services/paperTrading";
import {
  Plus,
  Wallet,
  TrendingUp,
  TrendingDown,
  Award,
  Trash2,
  ChevronRight,
  RefreshCw,
  X,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function PaperTradingView() {
  const state = useBackend();
  const portfolio = useMemo(() => getPaperPortfolio(), [state]);

  // Execution form states
  const [asset, setAsset] = useState<"BTC" | "XAU/USD">("BTC");
  const [side, setSide] = useState<"BUY" | "SELL">("BUY");
  const [size, setSize] = useState<string>("0.5");
  const [stopLoss, setStopLoss] = useState<string>("");
  const [takeProfit, setTakeProfit] = useState<string>("");

  const currentAssetPrice = useMemo(() => {
    return asset === "BTC" ? state.btcPrice : state.xauPrice;
  }, [asset, state]);

  // Adjust default size when switching assets
  const handleAssetChange = (newAsset: "BTC" | "XAU/USD") => {
    setAsset(newAsset);
    setSize(newAsset === "BTC" ? "0.5" : "25");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderSize = parseFloat(size);
    if (isNaN(orderSize) || orderSize <= 0) {
      toast.error("Please enter a valid order size");
      return;
    }

    const sl = stopLoss ? parseFloat(stopLoss) : undefined;
    const tp = takeProfit ? parseFloat(takeProfit) : undefined;

    const res = placePaperOrder({
      asset,
      side,
      size: orderSize,
      stopLoss: sl,
      takeProfit: tp,
    });

    if (res.success) {
      toast.success(`Mock order placed: ${side} ${orderSize} ${asset}`);
      setStopLoss("");
      setTakeProfit("");
    } else {
      toast.error(res.error || "Order execution failed");
    }
  };

  const handleClosePosition = (id: string, sideText: string, assetText: string) => {
    const res = closePaperPosition(id);
    if (res.success) {
      toast.info(`Closed position on ${assetText}`);
    } else {
      toast.error(res.error || "Could not close position");
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Paper Trading Terminal
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Place mock orders and inspect simulated portfolio statistics
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-accent/40 rounded border border-border/40 px-2.5 py-1 text-[10px] font-mono text-muted-foreground select-none">
          <span className="h-1.5 w-1.5 rounded-full bg-bull animate-pulse" /> Live Price Feed
          Connected
        </div>
      </div>

      {/* Portfolio Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <span className="text-[10px] uppercase font-bold text-muted-foreground">
            Portfolio Value
          </span>
          <span className="block mt-1 font-mono text-lg font-bold text-foreground tabular">
            ${portfolio.portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] text-muted-foreground">
            Cash: ${portfolio.cash.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="glass-card rounded-xl p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <span className="text-[10px] uppercase font-bold text-muted-foreground">
            Open Positions P&L
          </span>
          <span
            className={cn(
              "block mt-1 font-mono text-lg font-bold tabular",
              portfolio.openPnl >= 0 ? "text-bull" : "text-bear",
            )}
          >
            {portfolio.openPnl >= 0 ? "+" : ""}$
            {portfolio.openPnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] text-muted-foreground">Unrealized returns</span>
        </div>
        <div className="glass-card rounded-xl p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <span className="text-[10px] uppercase font-bold text-muted-foreground">
            Closed Profit / Loss
          </span>
          <span
            className={cn(
              "block mt-1 font-mono text-lg font-bold tabular",
              portfolio.closedPnl >= 0 ? "text-bull" : "text-bear",
            )}
          >
            {portfolio.closedPnl >= 0 ? "+" : ""}$
            {portfolio.closedPnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </span>
          <span className="text-[9px] text-muted-foreground">Realized balance updates</span>
        </div>
        <div className="glass-card rounded-xl p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <span className="text-[10px] uppercase font-bold text-muted-foreground">
            Trading Win Rate
          </span>
          <span className="block mt-1 font-mono text-lg font-bold text-foreground">
            {portfolio.winRate}%
          </span>
          <span className="text-[9px] text-muted-foreground">Of all closed runs</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Order execution ticket */}
        <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group h-fit">
          <div className="pb-3 border-b border-border/50">
            <h3 className="text-sm font-semibold text-foreground">Execution Desk</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Submit instant paper market tickets
            </p>
          </div>

          <form onSubmit={handlePlaceOrder} className="mt-4 space-y-4 text-xs">
            {/* Side selection button */}
            <div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                Action
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSide("BUY")}
                  className={cn(
                    "py-2 font-bold rounded-lg border text-center transition-all",
                    side === "BUY"
                      ? "bg-bull text-white border-bull"
                      : "border-border bg-background hover:bg-accent text-muted-foreground",
                  )}
                >
                  BUY / LONG
                </button>
                <button
                  type="button"
                  onClick={() => setSide("SELL")}
                  className={cn(
                    "py-2 font-bold rounded-lg border text-center transition-all",
                    side === "SELL"
                      ? "bg-bear text-white border-bear"
                      : "border-border bg-background hover:bg-accent text-muted-foreground",
                  )}
                >
                  SELL / SHORT
                </button>
              </div>
            </div>

            {/* Asset selection option */}
            <div>
              <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                Asset Pair
              </label>
              <select
                value={asset}
                onChange={(e) => handleAssetChange(e.target.value as "BTC" | "XAU/USD")}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
              >
                <option value="BTC">BTC/USD (Bitcoin Core)</option>
                <option value="XAU/USD">XAU/USD (Spot Gold)</option>
              </select>
            </div>

            {/* Sizes & pricing info */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                  Position Size
                </label>
                <input
                  type="number"
                  step="any"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder="e.g. 0.5"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                  required
                />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                  Est. Price Ticker
                </span>
                <div className="w-full bg-accent/40 border border-border/40 rounded-lg px-3 py-2 font-mono font-bold text-foreground tabular">
                  ${currentAssetPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>

            {/* Stop loss and Take profit */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                  Stop Loss (Optional)
                </label>
                <input
                  type="number"
                  step="any"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(e.target.value)}
                  placeholder="Exit price limit"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1.5">
                  Take Profit (Optional)
                </label>
                <input
                  type="number"
                  step="any"
                  value={takeProfit}
                  onChange={(e) => setTakeProfit(e.target.value)}
                  placeholder="Exit profit limit"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className={cn(
                "w-full py-2.5 font-bold rounded-lg transition-all text-white mt-4 flex items-center justify-center gap-1.5",
                side === "BUY" ? "bg-bull hover:bg-bull/90" : "bg-bear hover:bg-bear/90",
              )}
            >
              <Plus className="h-4 w-4" /> Execute {side} Order
            </button>
          </form>
        </div>

        {/* Positions & logs */}
        <div className="xl:col-span-2 space-y-6">
          {/* Active open positions */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-3">
              Open Positions ({portfolio.openPositions.length})
            </h3>

            {portfolio.openPositions.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground text-xs">
                No active open trades. Use the desk to execute a new trade.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/60">
                    <tr>
                      <th className="text-left py-2">Asset</th>
                      <th className="text-left py-2">Side</th>
                      <th className="text-right py-2">Size</th>
                      <th className="text-right py-2">Entry</th>
                      <th className="text-right py-2">Current</th>
                      <th className="text-right py-2">PnL</th>
                      <th className="text-center py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono">
                    {portfolio.openPositions.map((pos) => (
                      <tr key={pos.id} className="hover:bg-accent/30 transition-colors">
                        <td className="py-3 font-semibold text-foreground text-left">
                          {pos.asset}
                        </td>
                        <td className="py-3 text-left">
                          <span
                            className={cn(
                              "px-1.5 py-0.5 rounded text-[10px] font-bold",
                              pos.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                            )}
                          >
                            {pos.side}
                          </span>
                        </td>
                        <td className="py-3 text-right tabular text-foreground">{pos.size}</td>
                        <td className="py-3 text-right tabular text-foreground">
                          ${pos.entryPrice.toLocaleString()}
                        </td>
                        <td className="py-3 text-right tabular text-foreground">
                          ${pos.currentPrice.toLocaleString()}
                        </td>
                        <td
                          className={cn(
                            "py-3 text-right tabular font-bold",
                            pos.pnl >= 0 ? "text-bull" : "text-bear",
                          )}
                        >
                          {pos.pnl >= 0 ? "+" : ""}${pos.pnl.toLocaleString()} ({pos.pnlPercent}% )
                        </td>
                        <td className="py-3 text-center">
                          <button
                            onClick={() => handleClosePosition(pos.id, pos.side, pos.asset)}
                            className="rounded bg-accent hover:bg-destructive/10 hover:text-destructive p-1.5 text-muted-foreground transition-all"
                            title="Close Position"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recently closed positions history */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-3">
              Closed Trade History
            </h3>
            {portfolio.closedTrades.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground text-xs">
                No closed trades logged yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/60">
                    <tr>
                      <th className="text-left py-2">Asset</th>
                      <th className="text-left py-2">Side</th>
                      <th className="text-right py-2">Size</th>
                      <th className="text-right py-2">Entry Price</th>
                      <th className="text-right py-2">Exit Price</th>
                      <th className="text-right py-2">PnL</th>
                      <th className="text-right py-2">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono text-[11px]">
                    {portfolio.closedTrades.slice(0, 8).map((trade) => (
                      <tr
                        key={trade.id}
                        className="hover:bg-accent/30 transition-colors text-muted-foreground"
                      >
                        <td className="py-2.5 font-semibold text-foreground text-left">
                          {trade.asset}
                        </td>
                        <td className="py-2.5 text-left">
                          <span
                            className={cn(
                              "px-1.5 py-0.2 rounded text-[9px] font-semibold",
                              trade.side === "BUY" ? "bg-bull/5 text-bull" : "bg-bear/5 text-bear",
                            )}
                          >
                            {trade.side}
                          </span>
                        </td>
                        <td className="py-2.5 text-right tabular text-foreground">{trade.size}</td>
                        <td className="py-2.5 text-right tabular">
                          ${trade.entryPrice.toLocaleString()}
                        </td>
                        <td className="py-2.5 text-right tabular">
                          ${trade.exitPrice.toLocaleString()}
                        </td>
                        <td
                          className={cn(
                            "py-2.5 text-right tabular font-bold",
                            trade.pnl >= 0 ? "text-bull" : "text-bear",
                          )}
                        >
                          {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toLocaleString()}
                        </td>
                        <td className="py-2.5 text-right text-[10px]">
                          {new Date(trade.exitTime).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
