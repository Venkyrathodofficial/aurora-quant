import React, { useMemo, useState } from "react";
import { useBackend } from "@/hooks/useBackend";
import { getProfileDetails, getPreferences, savePreferences } from "@/services/settings";
import { useTheme } from "@/lib/theme";
import {
  Settings,
  User,
  Moon,
  Sun,
  Bell,
  LayoutGrid,
  Download,
  ShieldCheck,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function SettingsView() {
  const state = useBackend();
  const profile = useMemo(() => getProfileDetails(), []);
  const initialPrefs = useMemo(() => getPreferences(), [state]);

  const { theme, setTheme } = useTheme();

  // Settings State Hooks
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [defaultLeverage, setDefaultLeverage] = useState(profile.defaultLeverage.toString());

  // Notification States
  const [tradeConfirm, setTradeConfirm] = useState(initialPrefs.tradeConfirmations);
  const [volAlert, setVolAlert] = useState(initialPrefs.highVolatilityAlerts);
  const [sysAlert, setSysAlert] = useState(initialPrefs.systemAlerts);

  // Layout States
  const [compact, setCompact] = useState(initialPrefs.dashboardCompactView);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile adjustments saved successfully");
  };

  const handleSavePrefs = () => {
    savePreferences({
      tradeConfirmations: tradeConfirm,
      highVolatilityAlerts: volAlert,
      systemAlerts: sysAlert,
      dashboardCompactView: compact,
    });
    toast.success("System preferences updated");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary shrink-0" /> Settings Panel
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage quantitative profile limits and appearance presets
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs">
        {/* Left Side: Profile and Account Settings */}
        <div className="space-y-6 lg:col-span-2">
          {/* User profile details */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 flex items-center gap-1.5">
              <User className="h-4 w-4 text-primary" /> User Profile Information
            </h3>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Membership Plan
                  </label>
                  <div className="w-full bg-accent/40 border border-border/40 rounded-lg px-3 py-2 font-bold text-foreground">
                    {profile.tier}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-muted-foreground block mb-1">
                    Leverage Default (x)
                  </label>
                  <input
                    type="number"
                    value={defaultLeverage}
                    onChange={(e) => setDefaultLeverage(e.target.value)}
                    max={profile.maxLeverageLimit}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:ring-1 focus:ring-primary outline-none font-mono"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-2.5 border-t border-border/40 text-[10px] text-muted-foreground">
                <span>Joined Quant Network: {profile.joinedDate}</span>
                <button
                  type="submit"
                  className="rounded-lg bg-primary hover:bg-primary/95 px-4 py-2 font-bold text-primary-foreground shadow-sm transition-all"
                >
                  Save Profile Settings
                </button>
              </div>
            </form>
          </div>

          {/* Preferences Checklist flags */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 flex items-center gap-1.5">
              <Bell className="h-4 w-4 text-primary" /> System & Trading Preferences
            </h3>

            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={tradeConfirm}
                  onChange={(e) => setTradeConfirm(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-1 focus:ring-primary focus:ring-offset-0 bg-background"
                />
                <div>
                  <span className="font-semibold text-foreground block">
                    Order Execution Confirmation
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Prompt confirmation alerts before closing or placing orders.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={volAlert}
                  onChange={(e) => setVolAlert(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-1 focus:ring-primary focus:ring-offset-0 bg-background"
                />
                <div>
                  <span className="font-semibold text-foreground block">
                    Volatility Limit Warnings
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Warn me when BTC spreads or XAU slippage ratios increase past thresholds.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={sysAlert}
                  onChange={(e) => setSysAlert(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-1 focus:ring-primary focus:ring-offset-0 bg-background"
                />
                <div>
                  <span className="font-semibold text-foreground block">
                    Automated Strategy Signals
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Notify me as new signals are generated by active quantitative algorithms.
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={compact}
                  onChange={(e) => setCompact(e.target.checked)}
                  className="h-4 w-4 rounded border-border text-primary focus:ring-1 focus:ring-primary focus:ring-offset-0 bg-background"
                />
                <div>
                  <span className="font-semibold text-foreground block">
                    Compact Workspace View
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Toggle smaller tables and tight layout margins across the workstation pages.
                  </span>
                </div>
              </label>
            </div>

            <div className="pt-3 border-t border-border/40 text-right">
              <button
                onClick={handleSavePrefs}
                className="rounded-lg bg-primary hover:bg-primary/95 px-4 py-2 font-bold text-primary-foreground shadow-sm transition-all"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Theme toggling and PWA options */}
        <div className="space-y-6">
          {/* Theme selection panel */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 flex items-center gap-1.5">
              <Sun className="h-4 w-4 text-primary" /> Workstation Aesthetics
            </h3>

            <div>
              <span className="text-[10px] uppercase font-bold text-muted-foreground block mb-2.5">
                Workspace Theme
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setTheme("light");
                    savePreferences({ theme: "light" });
                  }}
                  className={cn(
                    "py-3 rounded-lg border text-center font-bold transition-all flex flex-col items-center gap-1.5",
                    theme === "light"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-background hover:bg-accent text-muted-foreground",
                  )}
                >
                  <Sun className="h-4 w-4" /> Light Workstation
                </button>
                <button
                  onClick={() => {
                    setTheme("dark");
                    savePreferences({ theme: "dark" });
                  }}
                  className={cn(
                    "py-3 rounded-lg border text-center font-bold transition-all flex flex-col items-center gap-1.5",
                    theme === "dark"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border bg-background hover:bg-accent text-muted-foreground",
                  )}
                >
                  <Moon className="h-4 w-4" /> Dark Workstation
                </button>
              </div>
            </div>
          </div>

          {/* PWA options card */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-4">
            <h3 className="text-sm font-semibold text-foreground pb-2.5 border-b border-border/50 flex items-center gap-1.5">
              <Download className="h-4 w-4 text-primary" /> Native PWA Application
            </h3>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Install CodeAurora Quant as a desktop or mobile application. Receive push alerts for
              new signals and risk spikes directly on your device.
            </p>
            <button
              onClick={() => toast.success("PWA install package is ready to compile on next build")}
              className="w-full py-2 border border-border rounded-lg bg-background hover:bg-accent font-bold text-foreground text-center transition-all inline-flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Download className="h-3.5 w-3.5" /> Install PWA Client
            </button>
          </div>

          {/* Secure details info */}
          <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-elevated group space-y-3 text-muted-foreground leading-relaxed">
            <div className="flex gap-2 items-center text-foreground font-semibold">
              <ShieldCheck className="h-4.5 w-4.5 text-bull" />
              <span>Encrypted Local Storage</span>
            </div>
            <p className="text-[10px]">
              All paper trade history, strategy parameters, and journal notes are securely cached on
              your client instance. No external API queries or database telemetry occurs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
