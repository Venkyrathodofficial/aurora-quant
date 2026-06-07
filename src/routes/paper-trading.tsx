import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { KpiCard } from "@/components/kpi-card";
import { openPositions, closedTrades, equityCurve } from "@/lib/mock-data";
import { EquityChart } from "@/components/charts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/paper-trading")({
  head: () => ({ meta: [{ title: "Paper Trading — CodeAurora Quant" }, { name: "description", content: "Simulated trading portfolio with open positions, P/L tracking, and performance metrics." }] }),
  component: PaperTrading,
});

const k = [
  { label: "Account Balance", value: "$250,000.00", delta: "Starting capital", trend: "flat" as const },
  { label: "Portfolio Equity", value: "$248,512.40", delta: "+2.14%", trend: "up" as const },
  { label: "Today's P/L", value: "+$3,184.22", delta: "+1.29%", trend: "up" as const },
  { label: "Open Exposure", value: "$84,210.55", delta: "33.9% of equity", trend: "flat" as const },
];

function PaperTrading() {
  return (
    <>
      <TopBar title="Paper Trading" subtitle="Risk-free simulated portfolio" />
      <main className="p-4 md:p-6 space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{k.map((x) => <KpiCard key={x.label} kpi={x} />)}</div>

        <section className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold tracking-tight">Portfolio Equity</h3>
          <p className="text-xs text-muted-foreground mb-2">Growth since inception</p>
          <EquityChart data={equityCurve} height={240} />
        </section>

        <section className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="p-5 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold tracking-tight">Open Positions</h3>
              <p className="text-xs text-muted-foreground">{openPositions.length} active trades</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-y border-border bg-muted/30">
                <tr>
                  <th className="text-left font-medium px-5 py-2">ID</th>
                  <th className="text-left font-medium">Asset</th>
                  <th className="text-left font-medium">Side</th>
                  <th className="text-right font-medium">Size</th>
                  <th className="text-right font-medium">Entry</th>
                  <th className="text-right font-medium">Mark</th>
                  <th className="text-right font-medium">P/L</th>
                  <th className="text-left font-medium pl-4">Strategy</th>
                </tr>
              </thead>
              <tbody>
                {openPositions.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 last:border-0 hover:bg-accent/30">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{p.id}</td>
                    <td className="font-medium">{p.asset}</td>
                    <td><span className={cn("rounded px-1.5 py-0.5 text-[11px] font-semibold",
                      p.side === "LONG" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{p.side}</span></td>
                    <td className="text-right tabular">{p.size}</td>
                    <td className="text-right tabular">${p.entry.toLocaleString()}</td>
                    <td className="text-right tabular">${p.mark.toLocaleString()}</td>
                    <td className={cn("text-right tabular font-medium", p.pnl >= 0 ? "text-bull" : "text-bear")}>
                      {p.pnl >= 0 ? "+" : ""}${p.pnl.toFixed(2)} <span className="text-[10px] opacity-70">({p.pnlPct.toFixed(2)}%)</span>
                    </td>
                    <td className="pl-4 text-muted-foreground text-xs">{p.strategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="p-5 pb-3"><h3 className="text-sm font-semibold tracking-tight">Recent Closed Trades</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-y border-border bg-muted/30">
                <tr>
                  <th className="text-left font-medium px-5 py-2">ID</th>
                  <th className="text-left font-medium">Asset</th>
                  <th className="text-right font-medium">Entry → Exit</th>
                  <th className="text-right font-medium">P/L</th>
                  <th className="text-left font-medium pl-4">Duration</th>
                  <th className="text-left font-medium">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {closedTrades.slice(0, 5).map((t) => (
                  <tr key={t.id} className="border-b border-border/50 last:border-0">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{t.id}</td>
                    <td className="font-medium">{t.asset}</td>
                    <td className="text-right tabular">${t.entry.toLocaleString()} → ${t.exit.toLocaleString()}</td>
                    <td className={cn("text-right tabular font-medium", t.pnl >= 0 ? "text-bull" : "text-bear")}>
                      {t.pnl >= 0 ? "+" : ""}${t.pnl.toFixed(2)}
                    </td>
                    <td className="pl-4 text-muted-foreground text-xs">{t.duration}</td>
                    <td><span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold",
                      t.outcome === "WIN" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{t.outcome}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
