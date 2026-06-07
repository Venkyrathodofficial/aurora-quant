import React, { useState, useMemo } from "react";
import { getTradingSignals, TradingSignal } from "@/services/signals";
import { useBackend } from "@/hooks/useBackend";
import {
  Filter,
  Radio,
  Shield,
  HelpCircle,
  ArrowUpRight,
  ArrowDownRight,
  Compass,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function SignalsView() {
  const state = useBackend();
  const [filterAsset, setFilterAsset] = useState<"ALL" | "BTC" | "XAU/USD">("ALL");
  const [filterStrategy, setFilterStrategy] = useState<string>("ALL");

  const signals = useMemo(() => {
    const assetFilter = filterAsset === "ALL" ? undefined : filterAsset;
    let list = getTradingSignals(assetFilter);
    if (filterStrategy !== "ALL") {
      list = list.filter((s) => s.strategy === filterStrategy);
    }
    return list;
  }, [filterAsset, filterStrategy, state]);

  const strategiesList = useMemo(() => {
    const all = getTradingSignals();
    return ["ALL", ...Array.from(new Set(all.map((s) => s.strategy)))];
  }, []);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Signals Terminal</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Automated signal feeds and real-time execution parameters
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Asset filter */}
          <div className="inline-flex rounded-lg bg-accent/60 p-0.5 border border-border/40 text-xs">
            <button
              onClick={() => setFilterAsset("ALL")}
              className={cn(
                "px-3 py-1 rounded-md transition-all font-semibold",
                filterAsset === "ALL"
                  ? "glass-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              All Assets
            </button>
            <button
              onClick={() => setFilterAsset("BTC")}
              className={cn(
                "px-3 py-1 rounded-md transition-all font-semibold",
                filterAsset === "BTC"
                  ? "glass-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              BTC
            </button>
            <button
              onClick={() => setFilterAsset("XAU/USD")}
              className={cn(
                "px-3 py-1 rounded-md transition-all font-semibold",
                filterAsset === "XAU/USD"
                  ? "glass-card text-foreground shadow-sm"
                  : "text-muted-foreground",
              )}
            >
              XAU/USD
            </button>
          </div>

          {/* Strategy filter */}
          <select
            value={filterStrategy}
            onChange={(e) => setFilterStrategy(e.target.value)}
            className="rounded-lg glass-card px-2.5 py-1 text-xs font-semibold text-foreground focus:ring-1 focus:ring-primary outline-none"
          >
            {strategiesList.map((s, i) => (
              <option key={i} value={s}>
                {s === "ALL" ? "All Strategies" : s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Signals */}
      {signals.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
          <Radio className="h-8 w-8 mx-auto text-muted-foreground/50 mb-3 animate-pulse" />
          <p className="text-sm font-semibold">No signals match current filters</p>
          <p className="text-xs mt-1">Try broadening your assets or strategy selection criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {signals.map((s) => (
            <div
              key={s.id}
              className={cn(
                "rounded-xl border glass-card p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-300 relative overflow-hidden",
                s.status === "ACTIVE" ? "border-border/80" : "border-border/40 opacity-75",
              )}
            >
              {/* Top Banner Asset + Side Info */}
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-foreground">{s.asset}</span>
                      <span className="text-[10px] bg-accent px-1.5 py-0.5 rounded font-mono font-bold text-muted-foreground">
                        {s.strategy}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono mt-0.5 block">
                      ID: #{s.id} · Generated{" "}
                      {new Date(s.timestamp).toLocaleTimeString(undefined, {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-bold font-mono tracking-wide",
                        s.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                      )}
                    >
                      {s.side}
                    </span>
                    <span
                      className={cn(
                        "text-[9px] uppercase font-bold px-1.5 py-0.2 rounded font-mono mt-1",
                        s.status === "ACTIVE"
                          ? "bg-bull/10 text-bull"
                          : s.status === "TRIGGERED"
                            ? "bg-primary/10 text-primary"
                            : "bg-muted text-muted-foreground",
                      )}
                    >
                      {s.status}
                    </span>
                  </div>
                </div>

                {/* Entry Parameters Grid */}
                <div className="grid grid-cols-3 gap-3 bg-accent/40 rounded-lg p-3.5 border border-border/40 my-4 text-center">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-muted-foreground">
                      Trigger Entry
                    </span>
                    <span className="block font-mono text-xs font-bold text-foreground mt-0.5 tabular">
                      ${s.entry.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-bear">Stop Loss</span>
                    <span className="block font-mono text-xs font-bold text-bear mt-0.5 tabular">
                      ${s.stopLoss.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-bull">Take Profit</span>
                    <span className="block font-mono text-xs font-bold text-bull mt-0.5 tabular">
                      ${s.takeProfit.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* AI Reasoning Text Box */}
                <div className="bg-background/40 border border-border/40 rounded-lg p-3 text-xs leading-relaxed text-muted-foreground relative">
                  <div className="flex items-center gap-1 mb-1 text-[10px] font-bold uppercase tracking-wider text-foreground">
                    <Sparkles className="h-3 w-3 text-primary shrink-0" /> Algorithmic Rationale
                  </div>
                  {s.reasoning}
                </div>
              </div>

              {/* Confidence / Risk Index Footer */}
              <div className="mt-5 pt-3.5 border-t border-border/60 grid grid-cols-2 gap-4 text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-semibold flex items-center gap-1">
                    Confidence Score <Compass className="h-3.5 w-3.5 text-muted-foreground/75" />
                  </span>
                  <span className="font-bold font-mono text-foreground">{s.confidence}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-semibold flex items-center gap-1">
                    Risk Matrix <Shield className="h-3.5 w-3.5 text-muted-foreground/75" />
                  </span>
                  <span className="font-bold font-mono text-foreground">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={cn(
                          "inline-block h-1.5 w-1.5 rounded-full ml-0.5",
                          idx < s.riskScore
                            ? s.riskScore >= 4
                              ? "bg-bear"
                              : "bg-primary"
                            : "bg-muted",
                        )}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
