import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { PriceChart } from "@/components/charts";
import { marketSummary, btcSeries, xauSeries } from "@/lib/mock-data";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/markets")({
  head: () => ({ meta: [{ title: "Markets — CodeAurora Quant" }, { name: "description", content: "Professional charts for BTC and XAU/USD with volume, volatility, and trend statistics." }] }),
  component: Markets,
});

function MarketBlock({ m, series, color }: { m: typeof marketSummary.btc; series: any[]; color: string }) {
  const up = m.change >= 0;
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <header className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{m.name}</p>
          <div className="flex items-baseline gap-3 mt-1">
            <h2 className="text-2xl font-semibold tracking-tight">{m.symbol}</h2>
            <span className="text-2xl font-semibold tabular">${m.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span className={cn("flex items-center text-sm font-medium tabular", up ? "text-bull" : "text-bear")}>
              {up ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
              {up ? "+" : ""}{m.change.toFixed(2)} ({m.changePct.toFixed(2)}%)
            </span>
          </div>
        </div>
        <div className="flex gap-1 rounded-md border border-border p-0.5 text-xs">
          {["1H", "4H", "1D", "1W", "1M"].map((tf, i) => (
            <button key={tf} className={cn("px-2.5 py-1 rounded font-medium", i === 2 ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground")}>{tf}</button>
          ))}
        </div>
      </header>
      <PriceChart data={series} color={color} height={340} />
      <div className="mt-4 grid grid-cols-2 md:grid-cols-6 gap-3 text-xs">
        {[
          ["24h High", `$${m.high.toLocaleString()}`],
          ["24h Low", `$${m.low.toLocaleString()}`],
          ["Volume", m.volume],
          ["Volatility", `${m.volatility}%`],
          ["Trend", up ? "Bullish" : "Bearish"],
          ["Spread", "0.02%"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground text-[11px] uppercase tracking-wider">{k}</p>
            <p className="mt-1 font-semibold tabular">{v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Markets() {
  return (
    <>
      <TopBar title="Markets" subtitle="BTC/USD · XAU/USD professional workspace" />
      <main className="p-4 md:p-6 space-y-5">
        <MarketBlock m={marketSummary.btc} series={btcSeries} color="var(--color-chart-1)" />
        <MarketBlock m={marketSummary.xau} series={xauSeries} color="var(--color-chart-3)" />
      </main>
    </>
  );
}
