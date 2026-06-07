import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { notifications } from "@/lib/mock-data";
import { Radio, Wallet, AlertTriangle, Cog } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — CodeAurora Quant" }, { name: "description", content: "Signal, trade, risk, and system alerts in a clean timeline." }] }),
  component: NotificationsPage,
});

const iconMap: any = { signal: Radio, trade: Wallet, risk: AlertTriangle, system: Cog };
const colorMap: any = { signal: "text-primary bg-primary/10", trade: "text-bull bg-bull/10", risk: "text-bear bg-bear/10", system: "text-muted-foreground bg-muted" };

function NotificationsPage() {
  return (
    <>
      <TopBar title="Notifications" subtitle="All alerts and system events" />
      <main className="p-4 md:p-6">
        <section className="rounded-xl border border-border bg-card overflow-hidden max-w-3xl">
          <ul>
            {notifications.map((n) => {
              const Icon = iconMap[n.type];
              return (
                <li key={n.id} className="flex items-start gap-3 p-4 border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors">
                  <div className={cn("rounded-md p-2 shrink-0", colorMap[n.type])}><Icon className="h-4 w-4" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-sm">{n.title}</p>
                      <span className="text-[11px] text-muted-foreground tabular shrink-0">{n.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </>
  );
}
