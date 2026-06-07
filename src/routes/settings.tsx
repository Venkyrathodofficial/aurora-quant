import { createFileRoute } from "@tanstack/react-router";
import { TopBar } from "@/components/top-bar";
import { useTheme } from "@/lib/theme";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — CodeAurora Quant" }, { name: "description", content: "Profile, appearance, notifications, and dashboard preferences." }] }),
  component: Settings,
});

function Card({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <header className="mb-4">
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
        {desc && <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>}
      </header>
      {children}
    </section>
  );
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/50 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {hint && <p className="text-xs text-muted-foreground mt-0.5">{hint}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Settings() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      <TopBar title="Settings" subtitle="Personalize your CodeAurora Quant workspace" />
      <main className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-5xl">
        <Card title="Profile" desc="Your account details">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center font-semibold text-accent-foreground">AM</div>
              <div><p className="text-sm font-medium">Alex Morgan</p><p className="text-xs text-muted-foreground">Pro · Institutional</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs">Full name</Label><Input defaultValue="Alex Morgan" className="mt-1" /></div>
              <div><Label className="text-xs">Email</Label><Input defaultValue="alex@codeaurora.io" className="mt-1" /></div>
            </div>
            <Button size="sm" className="mt-2">Save changes</Button>
          </div>
        </Card>

        <Card title="Appearance" desc="Theme and visual density">
          <Row label="Theme" hint="Light or professional dark trading environment">
            <div className="flex rounded-md border border-border p-0.5">
              <button onClick={() => setTheme("light")} className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${theme === "light" ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}><Sun className="h-3.5 w-3.5" />Light</button>
              <button onClick={() => setTheme("dark")} className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${theme === "dark" ? "bg-accent text-accent-foreground" : "text-muted-foreground"}`}><Moon className="h-3.5 w-3.5" />Dark</button>
            </div>
          </Row>
          <Row label="Compact tables" hint="Reduce padding in data tables"><Switch defaultChecked /></Row>
          <Row label="Show tabular numerals" hint="Aligned numbers for fast scanning"><Switch defaultChecked /></Row>
        </Card>

        <Card title="Notifications" desc="Choose what reaches you">
          <Row label="Signal alerts"><Switch defaultChecked /></Row>
          <Row label="Trade execution alerts"><Switch defaultChecked /></Row>
          <Row label="Risk & drawdown alerts"><Switch defaultChecked /></Row>
          <Row label="System & maintenance"><Switch /></Row>
          <Row label="Daily performance digest"><Switch defaultChecked /></Row>
        </Card>

        <Card title="Dashboard Preferences" desc="Configure your default view">
          <Row label="Default landing page" hint="Where you start each session">
            <select className="text-xs rounded-md border border-border bg-background px-2 py-1.5">
              <option>Dashboard</option><option>Markets</option><option>Signals</option><option>Paper Trading</option>
            </select>
          </Row>
          <Row label="Default chart timeframe">
            <select defaultValue="1D" className="text-xs rounded-md border border-border bg-background px-2 py-1.5">
              <option>1H</option><option>4H</option><option>1D</option><option>1W</option>
            </select>
          </Row>
          <Row label="Show benchmark on equity curve"><Switch defaultChecked /></Row>
        </Card>

        <Card title="PWA & Mobile" desc="Install CodeAurora Quant on your device">
          <Row label="Enable PWA" hint="Add to home screen on supported devices"><Switch defaultChecked /></Row>
          <Row label="Push notifications" hint="Requires browser permission"><Switch /></Row>
        </Card>
      </main>
    </>
  );
}
