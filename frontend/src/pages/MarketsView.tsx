import React, { useState, useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import { getMarketMetrics } from "@/services/markets";
import { PriceChart } from "@/components/charts";
import {
  TrendingUp,
  TrendingDown,
  RefreshCw,
  BarChart2,
  ShieldAlert,
  Percent,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function MarketsView() {
  const state = useBackend();
  const [selectedAsset, setSelectedAsset] = useState<"BTC" | "XAU/USD">("BTC");

  const metrics = useMemo(() => getMarketMetrics(selectedAsset), [selectedAsset, state]);

  const btcMetrics = useMemo(() => getMarketMetrics("BTC"), [state]);
  const xauMetrics = useMemo(() => getMarketMetrics("XAU/USD"), [state]);

  const assetDetails = useMemo(() => {
    return selectedAsset === "BTC"
      ? {
          supply: "19.71M BTC",
          dominance: "56.4%",
          marketCap: "$1.34T",
          color: "var(--color-bull)",
        }
      : {
          supply: "Infinite",
          dominance: "N/A",
          marketCap: "$15.8T",
          color: "oklch(0.74 0.16 75)",
        };
  }, [selectedAsset]);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Market Workstation</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time asset trackers and pricing order books
          </p>
        </div>

        {/* Toggle Asset Buttons */}
        <div className="inline-flex rounded-lg bg-accent/60 p-1 border border-border/40 select-none">
          <button
            onClick={() => setSelectedAsset("BTC")}
            className={cn(
              "px-4 py-1.5 text-xs font-semibold rounded-md transition-all",
              selectedAsset === "BTC"
                ? "glass-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Bitcoin (BTC)
          </button>
          <button
            onClick={() => setSelectedAsset("XAU/USD")}
            className={cn(
              "px-4 py-1.5 text-xs font-semibold rounded-md transition-all",
              selectedAsset === "XAU/USD"
                ? "glass-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            Gold (XAU/USD)
          </button>
        </div>
      </div>

      {/* Asset Prices Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* BTC Ticker Strip */}
        <button
          onClick={() => setSelectedAsset("BTC")}
          className={cn(
            "flex items-center justify-between p-4 rounded-xl border glass-card transition-all text-left shadow-sm hover:shadow-md",
            selectedAsset === "BTC" ? "border-primary ring-1 ring-primary/30" : "border-border/60",
          )}
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center font-bold text-xs text-foreground">
              ฿
            </div>
            <div>
              <span className="font-bold text-sm text-foreground block">Bitcoin</span>
              <span className="text-[10px] text-muted-foreground">BTC/USD</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-mono font-bold text-sm block text-foreground tabular">
              ${btcMetrics.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <span
              className={cn(
                "font-mono text-[10px] font-semibold flex items-center gap-0.5 justify-end",
                btcMetrics.changePercent >= 0 ? "text-bull" : "text-bear",
              )}
            >
              {btcMetrics.changePercent >= 0 ? "+" : ""}
              {btcMetrics.changePercent.toFixed(2)}%
            </span>
          </div>
        </button>

        {/* XAU Ticker Strip */}
        <button
          onClick={() => setSelectedAsset("XAU/USD")}
          className={cn(
            "flex items-center justify-between p-4 rounded-xl border glass-card transition-all text-left shadow-sm hover:shadow-md",
            selectedAsset === "XAU/USD"
              ? "border-primary ring-1 ring-primary/30"
              : "border-border/60",
          )}
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center font-bold text-xs text-foreground">
              Au
            </div>
            <div>
              <span className="font-bold text-sm text-foreground block">Gold Spot</span>
              <span className="text-[10px] text-muted-foreground">XAU/USD</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-mono font-bold text-sm block text-foreground tabular">
              ${xauMetrics.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
            <span
              className={cn(
                "font-mono text-[10px] font-semibold flex items-center gap-0.5 justify-end",
                xauMetrics.changePercent >= 0 ? "text-bull" : "text-bear",
              )}
            >
              {xauMetrics.changePercent >= 0 ? "+" : ""}
              {xauMetrics.changePercent.toFixed(2)}%
            </span>
          </div>
        </button>
      </div>

      {/* Main Chart Container and Metrics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* TradingView / Pricing Chart Workspace */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-xs uppercase font-bold text-muted-foreground">
                  {metrics.symbol} Technical Index
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <h2 className="text-lg font-bold text-foreground">{metrics.name} Ticker Chart</h2>
                  <span className="h-2 w-2 rounded-full bg-bull animate-pulse" />
                  <span className="text-[10px] text-muted-foreground font-mono">
                    Simulated Live Feed
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 bg-accent/40 rounded border border-border/40 px-2 py-1 text-[10px] font-mono text-muted-foreground">
                <RefreshCw className="h-3 w-3 animate-spin text-primary" /> Live updating...
              </div>
            </div>

            {/* Chart Area */}
            <div className="mt-2 h-[320px] rounded-lg border border-border/50 bg-background/50 p-2 overflow-hidden relative">
              <PriceChart data={metrics.history} color={assetDetails.color} height={300} />

              {/* Future Integration Watermark */}
              <div className="absolute top-4 right-4 pointer-events-none select-none opacity-20">
                <span className="text-[10px] font-mono border border-foreground/40 rounded px-1.5 py-0.5 font-bold uppercase text-foreground">
                  TradingView Integrated Placeholder
                </span>
              </div>
            </div>
          </div>

          {/* Asset Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">
                24h High
              </span>
              <span className="block mt-1 font-mono text-base font-bold text-foreground tabular">
                ${metrics.high.toLocaleString()}
              </span>
            </div>
            <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">24h Low</span>
              <span className="block mt-1 font-mono text-base font-bold text-foreground tabular">
                ${metrics.low.toLocaleString()}
              </span>
            </div>
            <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">Volume</span>
              <span className="block mt-1 font-mono text-base font-bold text-foreground tabular">
                {metrics.volume}
              </span>
            </div>
            <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">
                Volatility Ratio
              </span>
              <span className="block mt-1 font-mono text-base font-bold text-foreground tabular">
                {metrics.volatility}%
              </span>
            </div>
          </div>
        </div>

        {/* Live Order Book Workstation */}
        <div className="space-y-4">
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group flex flex-col h-full justify-between">
            <div>
              <div className="pb-2 border-b border-border/50">
                <h3 className="text-sm font-semibold text-foreground">Simulated Order Depth</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Bids and asks queues from liquidity pools
                </p>
              </div>

              {/* Asks (Sells) */}
              <div className="mt-4 space-y-1">
                <span className="text-[9px] uppercase font-bold text-bear block mb-1.5">
                  Asks (Sell Orders)
                </span>
                {[...metrics.orderBook.asks].reverse().map((ask, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-[11px] font-mono relative py-0.5 px-1 hover:bg-bear/5 transition-colors"
                  >
                    {/* Depth gauge representation in background */}
                    <div
                      className="absolute top-0 right-0 bottom-0 bg-bear/5 opacity-60 z-0"
                      style={{ width: `${(ask.total / metrics.orderBook.asks[7].total) * 100}%` }}
                    />
                    <span className="text-bear z-10 tabular">
                      ${ask.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-foreground z-10 tabular">{ask.size}</span>
                    <span className="text-muted-foreground/80 z-10 tabular">{ask.total}</span>
                  </div>
                ))}
              </div>

              {/* Spread Indicator bar */}
              <div className="my-3 py-1.5 bg-accent/60 border-y border-border/40 text-center font-mono text-[10px] text-muted-foreground flex justify-between px-2">
                <span>Spread</span>
                <span className="font-bold text-foreground">
                  {selectedAsset === "BTC" ? "$5.00" : "$0.25"}
                </span>
              </div>

              {/* Bids (Buys) */}
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold text-bull block mb-1.5">
                  Bids (Buy Orders)
                </span>
                {metrics.orderBook.bids.map((bid, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-[11px] font-mono relative py-0.5 px-1 hover:bg-bull/5 transition-colors"
                  >
                    {/* Depth gauge representation in background */}
                    <div
                      className="absolute top-0 left-0 bottom-0 bg-bull/5 opacity-60 z-0"
                      style={{ width: `${(bid.total / metrics.orderBook.bids[7].total) * 100}%` }}
                    />
                    <span className="text-bull z-10 tabular">
                      ${bid.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-foreground z-10 tabular">{bid.size}</span>
                    <span className="text-muted-foreground/80 z-10 tabular">{bid.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Market Health Meter */}
            <div className="mt-6 pt-3 border-t border-border/50">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground font-semibold">Market Health Index</span>
                <span className="font-bold text-bull">{metrics.healthScore}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-accent overflow-hidden border border-border/20">
                <div
                  className="h-full rounded-full bg-bull"
                  style={{ width: `${metrics.healthScore}%` }}
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-accent/40 rounded p-1.5 border border-border/40 text-center">
                  <span className="text-muted-foreground font-semibold block uppercase">
                    Trend Biasing
                  </span>
                  <span
                    className={cn(
                      "font-bold block mt-0.5",
                      metrics.trend === "BULLISH"
                        ? "text-bull"
                        : metrics.trend === "BEARISH"
                          ? "text-bear"
                          : "text-muted-foreground",
                    )}
                  >
                    {metrics.trend}
                  </span>
                </div>
                <div className="bg-accent/40 rounded p-1.5 border border-border/40 text-center">
                  <span className="text-muted-foreground font-semibold block uppercase">
                    Market Cap
                  </span>
                  <span className="font-bold text-foreground block mt-0.5">
                    {assetDetails.marketCap}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
