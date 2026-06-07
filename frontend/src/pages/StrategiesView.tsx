import React, { useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import { getStrategies, toggleStrategy } from "@/services/strategies";
import {
  Layers,
  Play,
  Pause,
  Activity,
  Award,
  TrendingDown,
  Percent,
  CircleDot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function StrategiesView() {
  const state = useBackend();
  const strategies = useMemo(() => getStrategies(), [state]);

  const handleToggle = (id: string, name: string) => {
    const res = toggleStrategy(id);
    if (res.success) {
      toast.success(`Algorithm '${name}' is now ${res.isActive ? "active" : "paused"}`);
    } else {
      toast.error(res.error || "Failed to toggle strategy");
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Quantitative Strategies
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Control and monitor automated algorithmic script engines
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-accent/40 rounded border border-border/40 px-2.5 py-1 text-[10px] font-mono text-muted-foreground select-none">
          <CircleDot className="h-3 w-3 text-bull animate-pulse" /> Core Engine Operational
        </div>
      </div>

      {/* Grid of Strategies */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {strategies.map((s) => (
          <div
            key={s.id}
            className={cn(
              "rounded-xl border glass-card p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between relative overflow-hidden",
              s.isActive ? "border-border/80" : "border-border/40 opacity-80",
            )}
          >
            {/* Status light */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-border/40">
              <div
                className={cn(
                  "h-full w-full transition-all duration-500",
                  s.isActive ? "bg-bull" : "bg-muted-foreground/40",
                )}
              />
            </div>

            <div>
              {/* Header Title + Toggle */}
              <div className="flex justify-between items-start mt-2">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-accent/60 p-2 text-muted-foreground">
                    <Layers className="h-4 w-4 text-foreground/80" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{s.name}</h3>
                    <span className="text-[9px] uppercase font-bold text-muted-foreground font-mono">
                      ID: {s.id}
                    </span>
                  </div>
                </div>

                {/* Toggle Button */}
                <button
                  onClick={() => handleToggle(s.id, s.name)}
                  className={cn(
                    "rounded-lg p-1.5 border transition-all text-xs font-bold flex items-center gap-1",
                    s.isActive
                      ? "bg-bear/10 text-bear border-bear/20 hover:bg-bear/20"
                      : "bg-bull/10 text-bull border-bull/20 hover:bg-bull/20",
                  )}
                  title={s.isActive ? "Pause Algorithm" : "Activate Algorithm"}
                >
                  {s.isActive ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" />{" "}
                      <span className="sr-only sm:not-sr-only text-[10px]">PAUSE</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />{" "}
                      <span className="sr-only sm:not-sr-only text-[10px]">RUN</span>
                    </>
                  )}
                </button>
              </div>

              {/* Description */}
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{s.description}</p>
            </div>

            {/* Metrics cards */}
            <div className="mt-5 pt-3 border-t border-border/50 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[10px]">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-semibold flex items-center gap-1">
                  Win Rate <Percent className="h-3 w-3" />
                </span>
                <span className="font-mono font-bold text-foreground">{s.winRate}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-semibold flex items-center gap-1">
                  Profit Factor <Award className="h-3 w-3" />
                </span>
                <span className="font-mono font-bold text-foreground">{s.profitFactor}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-semibold flex items-center gap-1">
                  Drawdown <TrendingDown className="h-3 w-3" />
                </span>
                <span className="font-mono font-bold text-foreground">{s.drawdown}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground font-semibold flex items-center gap-1">
                  Trades Count <Activity className="h-3 w-3" />
                </span>
                <span className="font-mono font-bold text-foreground">{s.tradeCount}</span>
              </div>
            </div>

            {/* Strategic Profit summary */}
            <div className="mt-4 pt-2.5 border-t border-border/40 flex justify-between items-center text-[10px]">
              <span className="text-muted-foreground font-semibold">Net Algorithm Profit</span>
              <span
                className={cn(
                  "font-mono font-bold text-xs tabular",
                  s.pnl >= 0 ? "text-bull" : "text-bear",
                )}
              >
                {s.pnl >= 0 ? "+" : ""}${s.pnl.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
