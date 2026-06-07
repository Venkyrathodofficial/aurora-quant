import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useBackend } from "@/hooks/useBackend";
import { getDashboardStats } from "@/services/dashboard";
import { toast } from "sonner";
import {
  TrendingUp,
  TrendingDown,
  Info,
  X,
  Sparkles,
  ArrowRight,
  TrendingUp as TrendIcon,
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { cn } from "@/lib/utils";

interface AssetBlock {
  symbol: string;
  name: string;
  category: "Store of Value" | "Smart Contracts" | "Memes" | "Metals";
  weight: number; // size in treemap
  basePriceMultiplier: number; // to compute mock price based on BTC or Gold
  isGold?: boolean;
}

const ASSETS: AssetBlock[] = [
  // Store of Value
  { symbol: "BTC", name: "Bitcoin", category: "Store of Value", weight: 45, basePriceMultiplier: 1 },
  // Smart Contracts
  { symbol: "ETH", name: "Ethereum", category: "Smart Contracts", weight: 26, basePriceMultiplier: 0.0515 },
  { symbol: "SOL", name: "Solana", category: "Smart Contracts", weight: 15, basePriceMultiplier: 0.00223 },
  { symbol: "ADA", name: "Cardano", category: "Smart Contracts", weight: 9, basePriceMultiplier: 0.0000062 },
  // Metals
  { symbol: "XAU", name: "Gold Spot", category: "Metals", weight: 20, basePriceMultiplier: 1, isGold: true },
  // Memes
  { symbol: "DOGE", name: "Dogecoin", category: "Memes", weight: 8, basePriceMultiplier: 0.00000215 },
  { symbol: "SHIB", name: "Shiba Inu", category: "Memes", weight: 5, basePriceMultiplier: 0.00000000034 },
];

export function MarketHeatmap() {
  const state = useBackend();
  const navigate = useNavigate();
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  const stats = useMemo(() => getDashboardStats(), [state]);

  // Compute live price and change % for all assets
  const liveAssetsData = useMemo(() => {
    const btcChange = stats.btcChangePct;
    const xauChange = stats.xauChangePct;

    return ASSETS.map((asset) => {
      let price = 0;
      let change = 0;
      let history: { price: number; time: number }[] = [];

      if (asset.symbol === "BTC") {
        price = state.btcPrice;
        change = btcChange;
        history = state.btcHistory.map((p, i) => ({ price: p, time: i }));
      } else if (asset.isGold) {
        price = state.xauPrice;
        change = xauChange;
        history = state.xauHistory.map((p, i) => ({ price: p, time: i }));
      } else {
        // Mock prices indexed to BTC price
        price = Number((state.btcPrice * asset.basePriceMultiplier).toFixed(
          asset.symbol === "SHIB" ? 8 : asset.symbol === "DOGE" ? 4 : 2
        ));
        
        // Add specific volatility multipliers for altcoins/memes
        const volMultiplier =
          asset.category === "Memes" ? 2.5 : asset.symbol === "SOL" ? 1.6 : 1.2;
        change = btcChange * volMultiplier;

        // Build mock history matching BTC price history curve
        history = state.btcHistory.map((p, i) => ({
          price: Number((p * asset.basePriceMultiplier).toFixed(
            asset.symbol === "SHIB" ? 8 : asset.symbol === "DOGE" ? 4 : 2
          )),
          time: i,
        }));
      }

      return {
        ...asset,
        price,
        change,
        history,
        volume: asset.isGold ? "18.4B" : asset.symbol === "BTC" ? "42.8B" : asset.symbol === "ETH" ? "15.2B" : "2.1B",
        high: price * 1.02,
        low: price * 0.98,
      };
    });
  }, [state, stats]);

  const activeAssetDetail = useMemo(() => {
    if (!selectedAsset) return null;
    return liveAssetsData.find((a) => a.symbol === selectedAsset) || null;
  }, [selectedAsset, liveAssetsData]);

  // Categorize computed assets
  const categories = useMemo(() => {
    const groups: Record<
      string,
      { label: string; assets: typeof liveAssetsData }
    > = {
      "Store of Value": { label: "Store of Value", assets: [] },
      "Smart Contracts": { label: "Smart Contracts", assets: [] },
      "Metals": { label: "Commodities & Metals", assets: [] },
      "Memes": { label: "Meme Assets", assets: [] },
    };

    liveAssetsData.forEach((asset) => {
      if (groups[asset.category]) {
        groups[asset.category].assets.push(asset);
      }
    });

    return Object.values(groups);
  }, [liveAssetsData]);

  const getColorClass = (change: number) => {
    if (change > 3.0) return "bg-emerald-500 hover:bg-emerald-400 text-emerald-950";
    if (change > 1.0) return "bg-emerald-600/80 hover:bg-emerald-500/80 text-emerald-50";
    if (change >= 0) return "bg-emerald-900/60 hover:bg-emerald-800/60 text-emerald-200 border-emerald-800/40";
    if (change > -1.0) return "bg-rose-950/60 hover:bg-rose-900/60 text-rose-200 border-rose-900/40";
    if (change > -3.0) return "bg-rose-800/80 hover:bg-rose-700/80 text-rose-50";
    return "bg-rose-600 hover:bg-rose-500 text-rose-950";
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Heatmap Grid Section */}
      <div className="glass-card flex-1 rounded-xl p-5 hover:border-primary/30 transition-all duration-300 group">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-border/50">
          <div>
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-1.5">
              Market Heatmap & Dominance Treemap
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Asset sizes represent market weights; colors indicate 24h returns percentage
            </p>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold select-none">
            <span className="text-bear">-3%</span>
            <span className="h-2 w-4 bg-rose-600 rounded-sm" />
            <span className="h-2 w-4 bg-rose-800/80 rounded-sm" />
            <span className="h-2 w-4 bg-rose-950/60 rounded-sm" />
            <span className="h-2 w-4 bg-emerald-900/60 rounded-sm" />
            <span className="h-2 w-4 bg-emerald-600/80 rounded-sm" />
            <span className="h-2 w-4 bg-emerald-500 rounded-sm" />
            <span className="text-bull">+3%</span>
          </div>
        </div>

        {/* Categories container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[380px]">
          {categories.map((cat) => {
            // Determine grid width based on sum of asset weights in category
            const totalCatWeight = cat.assets.reduce((sum, a) => sum + a.weight, 0);
            let colSpan = "md:col-span-3";
            if (cat.label.includes("Store of Value")) colSpan = "md:col-span-4";
            else if (cat.label.includes("Smart Contracts")) colSpan = "md:col-span-4";
            else if (cat.label.includes("Meme")) colSpan = "md:col-span-2";
            else colSpan = "md:col-span-2";

            return (
              <div
                key={cat.label}
                className={cn(
                  "rounded-lg bg-accent/20 border border-border/40 p-2.5 flex flex-col justify-between h-full",
                  colSpan
                )}
              >
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2 select-none">
                  {cat.label}
                </span>

                <div className="flex-1 flex flex-col gap-2">
                  {cat.assets.map((asset) => {
                    const colorStyle = getColorClass(asset.change);
                    // Determine internal asset box height proportion
                    let boxHeight = "flex-1";
                    if (asset.symbol === "BTC" || asset.symbol === "ETH") boxHeight = "h-36";
                    else if (asset.symbol === "SOL" || asset.symbol === "XAU") boxHeight = "h-24";
                    else boxHeight = "h-14";

                    return (
                      <button
                        key={asset.symbol}
                        onClick={() => setSelectedAsset(asset.symbol)}
                        className={cn(
                          "w-full rounded-md border border-transparent p-2.5 flex flex-col justify-between transition-all duration-200 text-left select-none relative overflow-hidden group cursor-pointer shadow-sm",
                          boxHeight,
                          colorStyle,
                          selectedAsset === asset.symbol ? "ring-2 ring-primary border-primary z-10" : ""
                        )}
                      >
                        <div className="flex justify-between items-start w-full relative z-10">
                          <span className="font-bold text-xs tracking-tight">{asset.symbol}</span>
                          <span className="text-[9px] font-mono font-bold">
                            {asset.change >= 0 ? "+" : ""}
                            {asset.change.toFixed(2)}%
                          </span>
                        </div>
                        <div className="mt-auto relative z-10 flex flex-col leading-none">
                          <span className="text-[10px] font-semibold opacity-75 truncate max-w-full">
                            {asset.name}
                          </span>
                          <span className="font-mono text-[11px] font-bold mt-1.5 block">
                            ${asset.price.toLocaleString(undefined, {
                              minimumFractionDigits: asset.symbol === "SHIB" ? 8 : 2,
                            })}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Slide-out / Side Details Drawer Panel */}
      {activeAssetDetail && (
        <div className="glass-card w-full lg:w-80 rounded-xl p-5 space-y-4 shrink-0 flex flex-col justify-between animate-in slide-in-from-right duration-300 border-primary/20 shadow-elevated">
          <div>
            <div className="flex justify-between items-start pb-2 border-b border-border/50">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                  Asset Statistics: {activeAssetDetail.symbol}
                </h3>
                <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                  {activeAssetDetail.category} Layer
                </span>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Main price and change info */}
            <div className="py-3 flex justify-between items-baseline">
              <span className="text-2xl font-bold font-mono tracking-tight text-foreground">
                ${activeAssetDetail.price.toLocaleString(undefined, {
                  minimumFractionDigits: activeAssetDetail.symbol === "SHIB" ? 8 : 2,
                })}
              </span>
              <span
                className={cn(
                  "font-mono text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5",
                  activeAssetDetail.change >= 0 ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear"
                )}
              >
                {activeAssetDetail.change >= 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {activeAssetDetail.change >= 0 ? "+" : ""}
                {activeAssetDetail.change.toFixed(2)}%
              </span>
            </div>

            {/* Sparkline Chart */}
            <div className="h-24 bg-background/40 border border-border/40 rounded-lg p-1.5 overflow-hidden relative">
              <span className="text-[9px] uppercase font-bold text-muted-foreground absolute top-1.5 left-2 z-10 pointer-events-none select-none flex items-center gap-1">
                <TrendIcon className="h-3 w-3 text-primary" /> Live 24h Trend spark
              </span>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={activeAssetDetail.history}
                  margin={{ top: 18, right: 2, left: 2, bottom: 2 }}
                >
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor={
                          activeAssetDetail.change >= 0 ? "var(--color-bull)" : "var(--color-bear)"
                        }
                        stopOpacity={0.2}
                      />
                      <stop
                        offset="100%"
                        stopColor={
                          activeAssetDetail.change >= 0 ? "var(--color-bull)" : "var(--color-bear)"
                        }
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke={
                      activeAssetDetail.change >= 0 ? "var(--color-bull)" : "var(--color-bear)"
                    }
                    strokeWidth={1.5}
                    fill="url(#chart-grad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Metrics parameters list */}
            <div className="grid grid-cols-2 gap-2 text-[10px] mt-4">
              <div className="bg-accent/40 rounded border border-border/30 p-2">
                <span className="text-[8px] uppercase font-bold text-muted-foreground">24h Volume</span>
                <span className="block font-mono font-bold text-foreground mt-0.5">
                  ${activeAssetDetail.volume} USD
                </span>
              </div>
              <div className="bg-accent/40 rounded border border-border/30 p-2">
                <span className="text-[8px] uppercase font-bold text-muted-foreground">Dominance Weight</span>
                <span className="block font-mono font-bold text-foreground mt-0.5">
                  {activeAssetDetail.weight}%
                </span>
              </div>
              <div className="bg-accent/40 rounded border border-border/30 p-2">
                <span className="text-[8px] uppercase font-bold text-muted-foreground">24h High</span>
                <span className="block font-mono font-bold text-foreground mt-0.5">
                  ${activeAssetDetail.high.toLocaleString(undefined, {
                    minimumFractionDigits: activeAssetDetail.symbol === "SHIB" ? 8 : 2,
                  })}
                </span>
              </div>
              <div className="bg-accent/40 rounded border border-border/30 p-2">
                <span className="text-[8px] uppercase font-bold text-muted-foreground">24h Low</span>
                <span className="block font-mono font-bold text-foreground mt-0.5">
                  ${activeAssetDetail.low.toLocaleString(undefined, {
                    minimumFractionDigits: activeAssetDetail.symbol === "SHIB" ? 8 : 2,
                  })}
                </span>
              </div>
            </div>

            {/* AI post-mortem block */}
            <div className="bg-accent/40 border border-border/40 rounded-lg p-3 text-[10px] leading-relaxed text-muted-foreground mt-4">
              <div className="flex items-center gap-1.5 mb-1 text-[9px] font-bold uppercase tracking-wider text-foreground">
                <Sparkles className="h-3 w-3 text-primary shrink-0 animate-pulse" /> AI Signal Assessment
              </div>
              {activeAssetDetail.symbol === "BTC"
                ? "Bitcoin maintains key structural support around $67k. Order book depth shows cluster bids forming."
                : activeAssetDetail.isGold
                ? "Gold spot exhibits tight consolidation on yields compression. Volatility indexes advise caution."
                : `Altcoin volatility indexes support ${activeAssetDetail.symbol === "DOGE" ? "SELL" : "BUY"} bias in sync with BTC macro strength metrics.`}
            </div>
          </div>

          {/* Quick Action buttons */}
          <div className="mt-4 pt-3.5 border-t border-border/50 flex gap-2">
            <button
              onClick={() => {
                if (activeAssetDetail.symbol === "BTC" || activeAssetDetail.symbol === "XAU") {
                  navigate("/paper-trading");
                } else {
                  toast.error(`${activeAssetDetail.symbol} trading pairs are locked in demo version.`);
                }
              }}
              className="glossy-button flex-1 py-2 rounded-lg text-primary-foreground font-bold text-[10px] text-center transition-all inline-flex items-center justify-center gap-1 shadow-sm cursor-pointer"
            >
              Paper Trade <ArrowRight className="h-3 w-3" />
            </button>
            <button
              onClick={() => navigate("/ai-analyst")}
              className="flex-1 py-2 rounded-lg border border-border bg-background hover:bg-accent text-foreground font-bold text-[10px] text-center transition-all inline-flex items-center justify-center gap-1 shadow-sm cursor-pointer"
            >
              Consult AI
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
