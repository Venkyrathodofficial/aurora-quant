import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export type KPI = { label: string; value: string; delta: string; trend: "up" | "down" | "flat" };

export function KpiCard({ kpi }: { kpi: KPI }) {
  const trendColor =
    kpi.trend === "up" ? "text-bull" : kpi.trend === "down" ? "text-bear" : "text-muted-foreground";
  const Icon = kpi.trend === "up" ? ArrowUpRight : kpi.trend === "down" ? ArrowDownRight : Minus;
  return (
    <div className="group relative glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group p-4 transition-shadow hover:shadow-[var(--shadow-elevated)]">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {kpi.label}
        </p>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-medium",
            trendColor,
            kpi.trend === "up" && "bg-bull/10",
            kpi.trend === "down" && "bg-bear/10",
            kpi.trend === "flat" && "bg-muted",
          )}
        >
          <Icon className="h-3 w-3" />
        </span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight tabular">{kpi.value}</p>
      <p className={cn("mt-1 text-xs tabular", trendColor)}>{kpi.delta}</p>
    </div>
  );
}
