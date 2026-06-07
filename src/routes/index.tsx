import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { KpiCard } from "@/components/kpi-card";
import { AreaSpark, EquityChart } from "@/components/charts";
import { kpis, marketSummary, equityCurve, btcSeries, xauSeries, aiInsights, signals } from "@/lib/mock-data";
import { ArrowDownRight, ArrowUpRight, Sparkles, AlertTriangle, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — CodeAurora Quant" },
      { name: "description", content: "Live overview of BTC and XAU/USD markets, portfolio performance, and AI-driven insights." },
    ],
  }),
  component: Dashboard,
});

function MarketCard({ m, series, color }: { m: typeof marketSummary.btc; series: any[]; color: string }) {
  const up = m.change >= 0;
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{m.name}</p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight">{m.symbol}</h3>
        </div>
        <div className={cn("flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium",
          up ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>
          {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {up ? "+" : ""}{m.changePct.toFixed(2)}%
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold tabular tracking-tight">
        ${m.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <p className={cn("mt-0.5 text-xs tabular", up ? "text-bull" : "text-bear")}>
        {up ? "+" : ""}${Math.abs(m.change).toFixed(2)} today
      </p>
      <div className="mt-3 -mx-1">
        <AreaSpark data={series} color={color} height={72} />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3 text-[11px]">
        <div><p className="text-muted-foreground">24h High</p><p className="tabular font-medium">${m.high.toLocaleString()}</p></div>
        <div><p className="text-muted-foreground">24h Low</p><p className="tabular font-medium">${m.low.toLocaleString()}</p></div>
        <div><p className="text-muted-foreground">Volume</p><p className="tabular font-medium">{m.volume}</p></div>
        <div><p className="text-muted-foreground">Volatility</p><p className="tabular font-medium">{m.volatility}%</p></div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <TopBar title="Dashboard" subtitle="Real-time intelligence across BTC and XAU/USD" />
      <main className="p-4 md:p-6 space-y-6">
        <section>
          <div className="flex items-end justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold tracking-tight">Portfolio</h2>
              <p className="text-xs text-muted-foreground">Live performance and risk indicators</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-3">
            {kpis.map((k) => <KpiCard key={k.label} kpi={k} />)}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <MarketCard m={marketSummary.btc} series={btcSeries} color="var(--color-chart-1)" />
          <MarketCard m={marketSummary.xau} series={xauSeries} color="var(--color-chart-3)" />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-sm font-semibold tracking-tight">Equity Curve</h3>
                <p className="text-xs text-muted-foreground">Portfolio vs benchmark · last 60 days</p>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-chart-1" />Equity</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-muted-foreground" />Benchmark</span>
              </div>
            </div>
            <EquityChart data={equityCurve} />
          </div>

          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold tracking-tight">AI Market Insights</h3>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Updated 2 minutes ago</p>
            <div className="mt-4 rounded-lg bg-accent/50 p-3">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Sentiment</p>
              <div className="mt-1 flex items-baseline justify-between">
                <p className="font-semibold tracking-tight">{aiInsights.sentiment}</p>
                <p className="tabular text-sm font-medium">{aiInsights.sentimentScore}/100</p>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-background overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${aiInsights.sentimentScore}%`, background: "var(--gradient-aurora)" }} />
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">{aiInsights.summary}</p>
            <div className="mt-4 space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground flex items-center gap-1.5"><Calendar className="h-3 w-3" /> Upcoming Events</p>
              {aiInsights.events.map((e) => (
                <div key={e.title} className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground tabular w-20">{e.time}</span>
                  <span className="flex-1 truncate">{e.title}</span>
                  <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-medium",
                    e.impact === "High" ? "bg-bear/10 text-bear" : "bg-warning/10 text-warning")}>{e.impact}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold tracking-tight">Latest Signals</h3>
              <p className="text-xs text-muted-foreground">High-confidence opportunities from active strategies</p>
            </div>
            <a href="/signals" className="text-xs text-primary font-medium hover:underline">View all →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr><th className="text-left font-medium py-2">Signal</th><th className="text-left font-medium">Asset</th><th className="text-right font-medium">Entry</th><th className="text-right font-medium">Confidence</th><th className="text-left font-medium pl-4">Strategy</th><th className="text-right font-medium">Time</th></tr>
              </thead>
              <tbody>
                {signals.slice(0, 4).map((s) => (
                  <tr key={s.id} className="border-b border-border/50 hover:bg-accent/30">
                    <td className="py-3">
                      <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold",
                        s.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{s.side}</span>
                    </td>
                    <td className="font-medium">{s.asset}</td>
                    <td className="text-right tabular">${s.entry.toLocaleString()}</td>
                    <td className="text-right tabular">{s.confidence}%</td>
                    <td className="pl-4 text-muted-foreground">{s.strategy}</td>
                    <td className="text-right text-muted-foreground text-xs">{s.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <h3 className="text-sm font-semibold tracking-tight">Risk Assessment</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiInsights.risks.map((r, i) => (
              <div key={i} className="rounded-lg border border-border bg-background p-3 text-xs text-muted-foreground">{r}</div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
