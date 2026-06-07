import React, { useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import {
  getDashboardStats,
  getRecentSignals,
  getPortfolioEquityHistory,
} from "@/services/dashboard";
import { AreaSpark, EquityChart } from "@/components/charts";
import { MarketHeatmap } from "@/components/MarketHeatmap";
import {
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  TrendingUp,
  TrendingDown,
  Wallet,
  Award,
  ShieldAlert,
  Sparkles,
  Plus,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function DashboardView() {
  const state = useBackend();
  const stats = useMemo(() => getDashboardStats(), [state]);
  const signals = useMemo(() => getRecentSignals(), [state]);
  const equityHistory = useMemo(() => getPortfolioEquityHistory(), [state]);

  const btcSeries = useMemo(() => {
    return state.btcHistory.map((p, i) => ({ price: p, t: i }));
  }, [state.btcHistory]);

  const xauSeries = useMemo(() => {
    return state.xauHistory.map((p, i) => ({ price: p, t: i }));
  }, [state.xauHistory]);

  const cards = [
    {
      label: "Portfolio Value",
      value: `$${stats.portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: `${stats.portfolioChangePct >= 0 ? "+" : ""}${stats.portfolioChangePct.toFixed(2)}%`,
      isPositive: stats.portfolioChangePct >= 0,
      icon: Wallet,
      desc: "Live cash + positions",
    },
    {
      label: "Win Rate",
      value: `${stats.winRate}%`,
      change: "+1.2% this wk",
      isPositive: true,
      icon: Award,
      desc: "Closed trade outcomes",
    },
    {
      label: "Peak Drawdown",
      value: `${stats.drawdown}%`,
      change: "Stable range",
      isPositive: true,
      icon: TrendingDown,
      desc: "Max drawdown metric",
    },
    {
      label: "Risk Score",
      value: `${stats.riskScore}/100`,
      change: "Low risk profile",
      isPositive: true,
      icon: ShieldAlert,
      desc: "Portfolio stress test",
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Overview Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time quantitative metrics and portfolio intelligence
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/paper-trading"
            className="glossy-button inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold text-primary-foreground transition-all gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> Place Trade
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="glass-card relative overflow-hidden rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                {card.label}
              </span>
              <div className="rounded-lg bg-accent/60 p-2 text-muted-foreground">
                <card.icon className="h-4 w-4 text-foreground/80" />
              </div>
            </div>
            <div className="mt-3">
              <span className="text-2xl font-bold font-mono tracking-tight text-foreground tabular">
                {card.value}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full",
                  card.isPositive ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                )}
              >
                {card.isPositive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {card.change}
              </span>
              <span className="text-[10px] text-muted-foreground">{card.desc}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Live Market tickers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* BTC Ticker */}
        <div className="glass-card rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-foreground">BTC/USD</span>
                <span className="text-[10px] bg-accent px-1.5 py-0.5 rounded font-mono font-bold text-muted-foreground">
                  CRIPTO
                </span>
              </div>
              <span className="text-xs text-muted-foreground">Bitcoin Core Spot</span>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold font-mono",
                stats.btcChangePct >= 0 ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
              )}
            >
              {stats.btcChangePct >= 0 ? "+" : ""}
              {stats.btcChangePct.toFixed(2)}%
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tracking-tight tabular text-foreground">
              ${stats.btcPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="mt-4 h-16 -mx-1">
            <AreaSpark data={btcSeries} color="var(--color-bull)" height={64} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/60 pt-3 text-[10px]">
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">24h Vol</span>
              <span className="font-bold font-mono text-foreground mt-0.5 block">42.8B USD</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">Spread</span>
              <span className="font-bold font-mono text-foreground mt-0.5 block">$5.00</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">State</span>
              <span className="font-bold font-mono text-bull mt-0.5 block flex items-center gap-1">
                <Activity className="h-3 w-3 animate-pulse" /> Active
              </span>
            </div>
          </div>
        </div>

        {/* XAU/USD Ticker */}
        <div className="glass-card rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base text-foreground">XAU/USD</span>
                <span className="text-[10px] bg-accent px-1.5 py-0.5 rounded font-mono font-bold text-muted-foreground">
                  METAL
                </span>
              </div>
              <span className="text-xs text-muted-foreground">Gold Spot / US Dollar</span>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold font-mono",
                stats.xauChangePct >= 0 ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
              )}
            >
              {stats.xauChangePct >= 0 ? "+" : ""}
              {stats.xauChangePct.toFixed(2)}%
            </div>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-3xl font-bold font-mono tracking-tight tabular text-foreground">
              ${stats.xauPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="mt-4 h-16 -mx-1">
            <AreaSpark data={xauSeries} color="oklch(0.74 0.16 75)" height={64} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/60 pt-3 text-[10px]">
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">24h Vol</span>
              <span className="font-bold font-mono text-foreground mt-0.5 block">18.4B USD</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">Spread</span>
              <span className="font-bold font-mono text-foreground mt-0.5 block">$0.25</span>
            </div>
            <div>
              <span className="text-muted-foreground block uppercase font-semibold">State</span>
              <span className="font-bold font-mono text-bull mt-0.5 block flex items-center gap-1">
                <Activity className="h-3 w-3 animate-pulse" /> Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Market Heatmap Treemap */}
      <MarketHeatmap />

      {/* Main Charts & Analytics Details */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Equity Curve Chart */}
        <div className="glass-card xl:col-span-2 rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                Cumulative Performance
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Account valuation compared to benchmark index
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-chart-1" />
                Portfolio Equity
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60" />
                Benchmark S&P
              </span>
            </div>
          </div>
          <div className="mt-2">
            <EquityChart data={equityHistory} height={260} />
          </div>
        </div>

        {/* AI Insight Snippet */}
        <div className="glass-card rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div>
            <div className="flex items-center gap-2 pb-2 border-b border-border/50">
              <Sparkles className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">AI Market Insights</h3>
            </div>
            <div className="mt-4 rounded-lg bg-accent/50 p-3.5 border border-border/40">
              <span className="text-[10px] uppercase font-bold text-muted-foreground">
                Algorithmic Sentiment
              </span>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-semibold text-sm text-foreground">Moderately Bullish</span>
                <span className="font-mono text-xs font-bold text-foreground">68/100</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-background overflow-hidden border border-border/20">
                <div
                  className="h-full rounded-full"
                  style={{ width: "68%", background: "var(--gradient-aurora)" }}
                />
              </div>
            </div>
            <p className="mt-3.5 text-xs leading-relaxed text-muted-foreground">
              BTC technical indicators report high dynamic buying wicks at $67,500. Macro
              correlations advise holding long-sided gold exposures light as CPI expectations
              trigger dynamic hedging.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">Updated 1 min ago</span>
            <Link
              to="/ai-analyst"
              className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Analyze Markets <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Latest Signals Panel */}
      <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Latest Strategy Signals</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              High-confidence triggers from automated quantitative scripts
            </p>
          </div>
          <Link to="/signals" className="text-xs text-primary font-semibold hover:underline">
            View Signal Center →
          </Link>
        </div>
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-xs">
            <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/80">
              <tr>
                <th className="text-left py-2 px-1">Signal</th>
                <th className="text-left py-2 px-1">Asset</th>
                <th className="text-right py-2 px-1">Trigger Entry</th>
                <th className="text-right py-2 px-1">Confidence</th>
                <th className="text-left py-2 px-1 pl-4">Strategy</th>
                <th className="text-right py-2 px-1">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {signals.map((s) => (
                <tr key={s.id} className="hover:bg-accent/40 transition-colors">
                  <td className="py-2.5 px-1">
                    <span
                      className={cn(
                        "inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-bold font-mono",
                        s.side === "BUY" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear",
                      )}
                    >
                      {s.side}
                    </span>
                  </td>
                  <td className="font-semibold text-foreground py-2.5 px-1">{s.asset}</td>
                  <td className="text-right font-mono font-medium tabular text-foreground py-2.5 px-1">
                    ${s.entry.toLocaleString()}
                  </td>
                  <td className="text-right font-mono text-foreground py-2.5 px-1">
                    {s.confidence}%
                  </td>
                  <td className="pl-4 text-muted-foreground py-2.5 px-1">{s.strategy}</td>
                  <td className="text-right text-muted-foreground font-mono py-2.5 px-1">
                    {s.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Alert and Warning Warnings */}
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 flex gap-3 items-start">
        <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground">
            Active Risk Warning: Impending Macro Event Volatility
          </h4>
          <p className="text-xs text-muted-foreground mt-0.5">
            US Core CPI reports are scheduled in less than 24 hours. Historically, asset spreads in
            BTC/USD and XAU/USD expand up to 400% during release. Automated stop loss triggers may
            encounter minor slippage.
          </p>
        </div>
      </div>
    </div>
  );
}
