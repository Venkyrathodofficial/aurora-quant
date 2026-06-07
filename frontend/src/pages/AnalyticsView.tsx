import React, { useMemo } from "react";
import { useBackend } from "@/hooks/useBackend";
import {
  getPortfolioMetrics,
  getMonthlyReturnsMatrix,
  getDrawdownData,
  getStrategyComparison,
} from "@/services/analytics";
import { getPortfolioEquityHistory } from "@/services/dashboard";
import { EquityChart } from "@/components/charts";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  Calendar,
  Award,
  Shield,
  Percent,
  TrendingUp,
  Compass,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AnalyticsView() {
  const state = useBackend();

  const metrics = useMemo(() => getPortfolioMetrics(), [state]);
  const returnsMatrix = useMemo(() => getMonthlyReturnsMatrix(), []);
  const drawdownData = useMemo(() => getDrawdownData(), []);
  const strategyCompare = useMemo(() => getStrategyComparison(), [state]);
  const equityHistory = useMemo(() => getPortfolioEquityHistory(), [state]);

  const cards = [
    { label: "Sharpe Ratio", value: metrics.sharpeRatio, desc: "Risk-adjusted return ratio" },
    { label: "Sortino Ratio", value: metrics.sortinoRatio, desc: "Downside risk-adjusted index" },
    { label: "Profit Factor", value: metrics.profitFactor, desc: "Gross profit / gross loss" },
    { label: "Max Drawdown", value: `${metrics.maxDrawdown}%`, desc: "Peak-to-trough peak value" },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Quantitative Analytics
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Hedge-fund performance indicators and monthly return matrixes
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-accent/40 rounded border border-border/40 px-2.5 py-1 text-[10px] font-mono text-muted-foreground select-none">
          <Award className="h-3.5 w-3.5 text-primary" /> Institutional Grade Audit
        </div>
      </div>

      {/* Hedge Fund Metrics Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, idx) => (
          <div key={idx} className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
            <span className="text-[10px] uppercase font-bold text-muted-foreground">{c.label}</span>
            <span className="block mt-1 font-mono text-xl font-bold text-foreground tabular">
              {c.value}
            </span>
            <span className="text-[9px] text-muted-foreground mt-0.5 block">{c.desc}</span>
          </div>
        ))}
      </div>

      {/* Equity & Drawdown Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cumulative performance */}
        <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div className="pb-3 border-b border-border/50 mb-4 flex justify-between items-center text-xs">
            <div>
              <h3 className="font-semibold text-foreground">Cumulative Performance</h3>
              <p className="text-muted-foreground text-[10px] mt-0.5">
                Asset returns compared to benchmark
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-chart-1" />
                Portfolio
              </span>
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-muted-foreground/60" />
                Benchmark
              </span>
            </div>
          </div>
          <div className="h-[220px]">
            <EquityChart data={equityHistory} height={210} />
          </div>
        </div>

        {/* Drawdown Curve */}
        <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
          <div className="pb-3 border-b border-border/50 mb-4 flex justify-between items-center text-xs">
            <div>
              <h3 className="font-semibold text-foreground">Drawdown Timeline (%)</h3>
              <p className="text-muted-foreground text-[10px] mt-0.5">
                Percentage drops from preceding equity peaks
              </p>
            </div>
            <span className="text-[10px] text-bear font-mono font-bold">Max Limit: -5%</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={drawdownData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="dd-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-bear)" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="var(--color-bear)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 9, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 9, fill: "var(--color-muted-foreground)" }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "var(--color-popover-foreground)",
                  }}
                  formatter={(v: unknown) => `${v}%`}
                />
                <Area
                  type="monotone"
                  dataKey="drawdown"
                  stroke="var(--color-bear)"
                  strokeWidth={1.5}
                  fill="url(#dd-grad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Monthly Returns Heatmap Calendar */}
      <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
        <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-4 flex items-center gap-1.5">
          <Calendar className="h-4 w-4 text-primary" /> Monthly Returns Heatmap (%)
        </h3>

        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-xs text-center border-collapse">
            <thead>
              <tr className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/80">
                <th className="py-2 text-left font-bold px-2">Year</th>
                <th className="py-2 px-1">Jan</th>
                <th className="py-2 px-1">Feb</th>
                <th className="py-2 px-1">Mar</th>
                <th className="py-2 px-1">Apr</th>
                <th className="py-2 px-1">May</th>
                <th className="py-2 px-1">Jun</th>
                <th className="py-2 px-1">Jul</th>
                <th className="py-2 px-1">Aug</th>
                <th className="py-2 px-1">Sep</th>
                <th className="py-2 px-1">Oct</th>
                <th className="py-2 px-1">Nov</th>
                <th className="py-2 px-1">Dec</th>
                <th className="py-2 px-2 text-right font-bold">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 font-mono text-[11px] tabular">
              {returnsMatrix.map((row) => (
                <tr key={row.year} className="hover:bg-accent/30 transition-colors">
                  <td className="py-3 text-left font-bold text-foreground px-2">{row.year}</td>
                  {[
                    row.jan,
                    row.feb,
                    row.mar,
                    row.apr,
                    row.may,
                    row.jun,
                    row.jul,
                    row.aug,
                    row.sep,
                    row.oct,
                    row.nov,
                    row.dec,
                  ].map((val, idx) => {
                    const isZero = val === 0;
                    const isPos = val > 0;
                    return (
                      <td
                        key={idx}
                        className={cn(
                          "py-3 px-1 rounded transition-colors font-medium",
                          isZero
                            ? "text-muted-foreground/40"
                            : isPos
                              ? "text-bull bg-bull/5 hover:bg-bull/10"
                              : "text-bear bg-bear/5 hover:bg-bear/10",
                        )}
                      >
                        {isZero ? "0.0" : `${isPos ? "+" : ""}${val.toFixed(1)}`}
                      </td>
                    );
                  })}
                  <td
                    className={cn(
                      "py-3 text-right font-bold px-2",
                      row.total >= 0 ? "text-bull" : "text-bear",
                    )}
                  >
                    {row.total >= 0 ? "+" : ""}
                    {row.total.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Strategies Comparison Grid */}
      <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group">
        <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 mb-3 flex items-center gap-1.5">
          <BarChart3 className="h-4 w-4 text-primary" /> Strategy Correlation Comparative
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="text-[10px] uppercase font-bold text-muted-foreground border-b border-border/60">
              <tr>
                <th className="py-2 px-1">Strategy Name</th>
                <th className="py-2 px-1 text-right">Win Rate</th>
                <th className="py-2 px-1 text-right">Profit Factor</th>
                <th className="py-2 px-1 text-right">Max Drawdown</th>
                <th className="py-2 px-1 text-right">Total Net Return</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 font-mono">
              {strategyCompare.map((sc, i) => (
                <tr key={i} className="hover:bg-accent/40 transition-colors">
                  <td className="py-3 px-1 text-foreground font-semibold font-sans">{sc.name}</td>
                  <td className="py-3 px-1 text-right tabular text-foreground">{sc.winRate}%</td>
                  <td className="py-3 px-1 text-right tabular text-foreground">
                    {sc.profitFactor}
                  </td>
                  <td className="py-3 px-1 text-right tabular text-bear">{sc.drawdown}%</td>
                  <td
                    className={cn(
                      "py-3 px-1 text-right tabular font-bold",
                      sc.pnl >= 0 ? "text-bull" : "text-bear",
                    )}
                  >
                    {sc.pnl >= 0 ? "+" : ""}${sc.pnl.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
