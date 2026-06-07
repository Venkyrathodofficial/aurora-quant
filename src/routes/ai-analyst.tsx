import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { aiInsights } from "@/lib/mock-data";
import { Brain, TrendingUp, Newspaper, Calendar, ShieldAlert, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ai-analyst")({
  head: () => ({ meta: [{ title: "AI Market Analyst — CodeAurora Quant" }, { name: "description", content: "AI-driven market summary, sentiment, news impact, economic events, and recommendations." }] }),
  component: AIAnalyst,
});

function Section({ icon: Icon, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <header className="flex items-center gap-2 mb-3">
        <div className="rounded-md bg-accent p-1.5"><Icon className="h-4 w-4 text-primary" /></div>
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      </header>
      {children}
    </section>
  );
}

function AIAnalyst() {
  return (
    <>
      <TopBar title="AI Market Analyst" subtitle="Synthesized intelligence across markets, news, and risk" />
      <main className="p-4 md:p-6 space-y-5">
        <section className="rounded-2xl border border-border p-6 relative overflow-hidden" style={{ background: "var(--gradient-aurora)" }}>
          <div className="absolute inset-[1px] rounded-[15px] bg-card p-6">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Daily Market Brief</p>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              {aiInsights.sentiment} <span className="text-muted-foreground font-normal">· {aiInsights.sentimentScore}/100 sentiment</span>
            </h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-3xl">{aiInsights.summary}</p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Section icon={TrendingUp} title="Sentiment Analysis">
            <div className="space-y-3">
              {[
                ["BTC/USD", "Bullish", 72],
                ["XAU/USD", "Neutral", 54],
                ["DXY", "Soft", 38],
                ["Risk Assets", "Constructive", 66],
              ].map(([name, label, score]) => (
                <div key={name as string}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">{name}</span>
                    <span className="text-muted-foreground">{label} · <span className="tabular">{score}</span></span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full" style={{ width: `${score}%`, background: "var(--gradient-aurora)" }} />
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={Newspaper} title="News Impact">
            <ul className="space-y-3 text-sm">
              {[
                { t: "Spot BTC ETFs see $284M net inflow", i: "Bullish" },
                { t: "Fed minutes signal patience on cuts", i: "Mixed" },
                { t: "Geopolitical tensions lift gold bids", i: "Bullish XAU" },
                { t: "Stablecoin supply at 6-month high", i: "Bullish" },
              ].map((n) => (
                <li key={n.t} className="flex items-start justify-between gap-3 border-b border-border/50 pb-2 last:border-0">
                  <span>{n.t}</span>
                  <span className="text-[10px] rounded bg-accent text-accent-foreground px-1.5 py-0.5 shrink-0">{n.i}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section icon={Calendar} title="Economic Events">
            <div className="space-y-2">
              {aiInsights.events.map((e) => (
                <div key={e.title} className="flex items-center justify-between text-sm border-b border-border/50 pb-2 last:border-0">
                  <div>
                    <p className="font-medium">{e.title}</p>
                    <p className="text-[11px] text-muted-foreground tabular">{e.time}</p>
                  </div>
                  <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-medium",
                    e.impact === "High" ? "bg-bear/10 text-bear" : "bg-warning/10 text-warning")}>{e.impact} impact</span>
                </div>
              ))}
            </div>
          </Section>

          <Section icon={ShieldAlert} title="Risk Analysis">
            <ul className="space-y-2 text-sm">
              {aiInsights.risks.map((r) => (
                <li key={r} className="flex gap-2"><span className="text-warning mt-1">●</span><span className="text-muted-foreground">{r}</span></li>
              ))}
            </ul>
          </Section>
        </div>

        <Section icon={Lightbulb} title="Recommendations">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {aiInsights.recommendations.map((r, i) => (
              <div key={i} className="rounded-lg border border-border bg-background p-4">
                <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Action {i + 1}</p>
                <p className="mt-1 text-sm leading-relaxed">{r}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>
    </>
  );
}
