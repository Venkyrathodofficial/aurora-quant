import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { signals } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Clock, Shield, Target } from "lucide-react";

export const Route = createFileRoute("/signals")({
  head: () => ({ meta: [{ title: "Signals — CodeAurora Quant" }, { name: "description", content: "AI-generated trade signals with entry, stop loss, take profit, and confidence scoring." }] }),
  component: Signals,
});

function Signals() {
  return (
    <>
      <TopBar title="Signals" subtitle="High-confidence trade ideas from active strategies" />
      <main className="p-4 md:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {signals.map((s) => (
            <article key={s.id} className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-[var(--shadow-elevated)]">
              <header className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn("rounded-md px-2 py-0.5 text-xs font-semibold",
                    s.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{s.side}</span>
                  <h3 className="font-semibold tracking-tight">{s.asset}</h3>
                </div>
                <span className="text-[11px] text-muted-foreground tabular flex items-center gap-1"><Clock className="h-3 w-3" />{s.time}</span>
              </header>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-md bg-muted/50 p-2"><p className="text-muted-foreground text-[10px] uppercase tracking-wider">Entry</p><p className="mt-0.5 font-semibold tabular">${s.entry.toLocaleString()}</p></div>
                <div className="rounded-md bg-bear/5 p-2"><p className="text-muted-foreground text-[10px] uppercase tracking-wider">Stop</p><p className="mt-0.5 font-semibold tabular text-bear">${s.sl.toLocaleString()}</p></div>
                <div className="rounded-md bg-bull/5 p-2"><p className="text-muted-foreground text-[10px] uppercase tracking-wider">Target</p><p className="mt-0.5 font-semibold tabular text-bull">${s.tp.toLocaleString()}</p></div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1"><Target className="h-3 w-3" />Confidence</p>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden"><div className="h-full bg-primary" style={{ width: `${s.confidence}%` }} /></div>
                    <span className="text-xs font-semibold tabular w-9 text-right">{s.confidence}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1"><Shield className="h-3 w-3" />Risk</p>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden"><div className="h-full bg-warning" style={{ width: `${s.risk}%` }} /></div>
                    <span className="text-xs font-semibold tabular w-9 text-right">{s.risk}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.strategy} · {s.id}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{s.reason}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
