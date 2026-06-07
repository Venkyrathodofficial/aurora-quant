import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { TopBar } from "@/components/top-bar";
import { closedTrades } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Trade Journal — CodeAurora Quant" }, { name: "description", content: "Professional trade journal with details, outcomes, and reflective notes." }] }),
  component: Journal,
});

function Journal() {
  const [selected, setSelected] = useState<typeof closedTrades[number] | null>(null);
  return (
    <>
      <TopBar title="Trade Journal" subtitle="Review and annotate every trade" />
      <main className="p-4 md:p-6 space-y-4">
        <section className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted-foreground border-b border-border bg-muted/30">
                <tr>
                  <th className="text-left font-medium px-5 py-2.5">ID</th>
                  <th className="text-left font-medium">Asset</th>
                  <th className="text-left font-medium">Side</th>
                  <th className="text-right font-medium">Entry</th>
                  <th className="text-right font-medium">Exit</th>
                  <th className="text-right font-medium">Qty</th>
                  <th className="text-right font-medium">P/L</th>
                  <th className="text-left font-medium pl-4">Duration</th>
                  <th className="text-left font-medium">Strategy</th>
                  <th className="text-left font-medium">Outcome</th>
                </tr>
              </thead>
              <tbody>
                {closedTrades.map((t) => (
                  <tr key={t.id} onClick={() => setSelected(t)}
                    className="border-b border-border/50 last:border-0 hover:bg-accent/30 cursor-pointer">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{t.id}</td>
                    <td className="font-medium">{t.asset}</td>
                    <td><span className={cn("rounded px-1.5 py-0.5 text-[11px] font-semibold",
                      t.side === "LONG" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{t.side}</span></td>
                    <td className="text-right tabular">${t.entry.toLocaleString()}</td>
                    <td className="text-right tabular">${t.exit.toLocaleString()}</td>
                    <td className="text-right tabular">{t.qty}</td>
                    <td className={cn("text-right tabular font-medium", t.pnl >= 0 ? "text-bull" : "text-bear")}>
                      {t.pnl >= 0 ? "+" : ""}${t.pnl.toFixed(2)}
                    </td>
                    <td className="pl-4 text-muted-foreground text-xs">{t.duration}</td>
                    <td className="text-muted-foreground text-xs">{t.strategy}</td>
                    <td><span className={cn("rounded px-1.5 py-0.5 text-[10px] font-semibold",
                      t.outcome === "WIN" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{t.outcome}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent className="w-full sm:max-w-lg p-6">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
                  <span>{selected.asset}</span>
                  <span className={cn("rounded px-1.5 py-0.5 text-[11px] font-semibold",
                    selected.side === "LONG" ? "bg-bull/10 text-bull" : "bg-bear/10 text-bear")}>{selected.side}</span>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Entry", `$${selected.entry.toLocaleString()}`],
                    ["Exit", `$${selected.exit.toLocaleString()}`],
                    ["Quantity", selected.qty.toString()],
                    ["Duration", selected.duration],
                    ["Strategy", selected.strategy],
                    ["Outcome", selected.outcome],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-muted/40 p-3">
                      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</p>
                      <p className="mt-0.5 font-medium tabular">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-border p-4">
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Realized P/L</p>
                  <p className={cn("mt-1 text-2xl font-semibold tabular", selected.pnl >= 0 ? "text-bull" : "text-bear")}>
                    {selected.pnl >= 0 ? "+" : ""}${selected.pnl.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">Notes</p>
                  <p className="text-sm leading-relaxed">{selected.notes}</p>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
