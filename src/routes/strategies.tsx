import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { strategies } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Activity, Pause, Play } from "lucide-react";

export const Route = createFileRoute("/strategies")({
  head: () => ({ meta: [{ title: "Strategies — CodeAurora Quant" }, { name: "description", content: "Active and paused trading strategies with performance, win rate, and drawdown metrics." }] }),
  component: Strategies,
});

function Strategies() {
  return (
    <>
      <TopBar title="Strategies" subtitle="Manage and monitor algorithmic strategies" />
      <main className="p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {strategies.map((s) => {
            const active = s.status === "Active";
            return (
              <article key={s.name} className="rounded-xl border border-border bg-card p-5 hover:shadow-[var(--shadow-elevated)] transition-shadow">
                <header className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold tracking-tight">{s.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
                      <Activity className="h-3 w-3" /> {s.signals} signals generated
                    </p>
                  </div>
                  <span className={cn("flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium",
                    active ? "bg-bull/10 text-bull" : "bg-muted text-muted-foreground")}>
                    {active ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3 fill-current" />}
                    {s.status}
                  </span>
                </header>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider">Win Rate</p>
                    <p className="mt-1 text-lg font-semibold tabular">{s.winRate}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider">Profit Factor</p>
                    <p className="mt-1 text-lg font-semibold tabular">{s.profitFactor}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider">Drawdown</p>
                    <p className="mt-1 text-lg font-semibold tabular text-bear">{s.drawdown}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[11px] uppercase tracking-wider">Total P/L</p>
                    <p className="mt-1 text-lg font-semibold tabular text-bull">+${s.pnl.toLocaleString()}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex justify-between text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                    <span>Performance</span><span className="tabular">{s.winRate}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.winRate}%`, background: "var(--gradient-aurora)" }} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
