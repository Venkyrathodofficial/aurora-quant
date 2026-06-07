import { Fragment } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { EquityChart, ReturnsBars } from "@/components/charts";
import { equityCurve, monthlyReturns, strategies } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — CodeAurora Quant" }, { name: "description", content: "Equity curve, monthly returns, drawdown analysis, and strategy comparison." }] }),
  component: Analytics,
});

const heatmap = Array.from({ length: 12 }, (_, m) =>
  Array.from({ length: 7 }, (_, d) => +(Math.sin(m * d / 4) + Math.cos(m / 2 + d)).toFixed(2)),
);

function Analytics() {
  return (
    <>
      <TopBar title="Analytics" subtitle="Deep performance analysis and risk metrics" />
      <main className="p-4 md:p-6 space-y-5">
        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-semibold tracking-tight">Equity Curve</h3>
              <p className="text-xs text-muted-foreground">Cumulative portfolio performance vs benchmark</p>
            </div>
          </div>
          <EquityChart data={equityCurve} height={320} />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold tracking-tight">Monthly Returns</h3>
            <p className="text-xs text-muted-foreground mb-2">Calendar year breakdown</p>
            <ReturnsBars data={monthlyReturns} />
          </section>

          <section className="rounded-xl border border-border bg-card p-5">
            <h3 className="text-sm font-semibold tracking-tight">Risk Metrics</h3>
            <p className="text-xs text-muted-foreground mb-4">Trailing 90 days</p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                ["Sharpe Ratio", "1.87"],
                ["Sortino Ratio", "2.41"],
                ["Max Drawdown", "-6.21%"],
                ["Recovery Days", "12"],
                ["Volatility", "14.2%"],
                ["Beta (vs BTC)", "0.62"],
                ["Win/Loss Ratio", "2.1"],
                ["Expectancy", "$182"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-muted/40 p-3">
                  <p className="text-muted-foreground text-[11px] uppercase tracking-wider">{k}</p>
                  <p className="mt-1 text-lg font-semibold tabular">{v}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold tracking-tight">Performance Heatmap</h3>
          <p className="text-xs text-muted-foreground mb-4">Returns by month × day-of-week intensity</p>
          <div className="grid gap-1" style={{ gridTemplateColumns: "auto repeat(7, minmax(0,1fr))" }}>
            <div />
            {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => <div key={d} className="text-[10px] text-muted-foreground text-center">{d}</div>)}
            {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m, mi) => (
              <Fragment key={m}>
                <div className="text-[10px] text-muted-foreground pr-2 self-center">{m}</div>
                {heatmap[mi].map((v, di) => {
                  const intensity = Math.min(1, Math.abs(v));
                  const pos = v >= 0;
                  return (
                    <div key={mi + "-" + di}
                      className="aspect-square rounded"
                      style={{ background: `color-mix(in oklab, var(--color-${pos ? "bull" : "bear"}) ${intensity * 70 + 8}%, transparent)` }}
                      title={`${m}: ${v >= 0 ? "+" : ""}${(v * 2).toFixed(2)}%`}
                    />
                  );
                })}
              </Fragment>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold tracking-tight mb-3">Strategy Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr>
                  <th className="text-left font-medium py-2">Strategy</th>
                  <th className="text-right font-medium">Win Rate</th>
                  <th className="text-right font-medium">Profit Factor</th>
                  <th className="text-right font-medium">Drawdown</th>
                  <th className="text-right font-medium">Signals</th>
                  <th className="text-right font-medium">Total P/L</th>
                </tr>
              </thead>
              <tbody>
                {strategies.map((s) => (
                  <tr key={s.name} className="border-b border-border/50 last:border-0">
                    <td className="py-3 font-medium">{s.name}</td>
                    <td className="text-right tabular">{s.winRate}%</td>
                    <td className="text-right tabular">{s.profitFactor}</td>
                    <td className={cn("text-right tabular", "text-bear")}>{s.drawdown}%</td>
                    <td className="text-right tabular">{s.signals}</td>
                    <td className="text-right tabular font-medium text-bull">+${s.pnl.toLocaleString()}</td>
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
