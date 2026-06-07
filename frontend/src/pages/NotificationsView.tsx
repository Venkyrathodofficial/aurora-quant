import React, { useMemo, useState } from "react";
import { useBackend } from "@/hooks/useBackend";
import {
  getNotifications,
  markAsRead,
  markAllNotificationsRead,
  clearNotifications,
} from "@/services/notifications";
import {
  Bell,
  Check,
  Trash2,
  ShieldAlert,
  Radio,
  Wallet,
  Settings,
  CheckCheck,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function NotificationsView() {
  const state = useBackend();
  const list = useMemo(() => getNotifications(), [state]);
  const [filter, setFilter] = useState<"all" | "trade" | "signal" | "risk" | "system">("all");

  const filteredList = useMemo(() => {
    if (filter === "all") return list;
    return list.filter((n) => n.type === filter);
  }, [list, filter]);

  const handleMarkRead = (id: string) => {
    markAsRead(id);
  };

  const handleMarkAllRead = () => {
    markAllNotificationsRead();
    toast.info("All notifications marked as read");
  };

  const handleClear = () => {
    clearNotifications();
    toast.success("Notifications feed cleared");
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "risk":
        return <ShieldAlert className="h-4 w-4 text-bear" />;
      case "signal":
        return <Radio className="h-4 w-4 text-bull" />;
      case "trade":
        return <Wallet className="h-4 w-4 text-primary" />;
      default:
        return <Settings className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Bell className="h-6 w-6 text-primary shrink-0" /> System Notifications
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Timeline alerts for strategy signals, trades, and risk limits
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 text-xs font-semibold">
          <button
            onClick={handleMarkAllRead}
            disabled={list.length === 0}
            className="inline-flex items-center justify-center rounded-lg glass-card px-3 py-2 text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50 disabled:pointer-events-none transition-all gap-1.5"
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark All Read
          </button>
          <button
            onClick={handleClear}
            disabled={list.length === 0}
            className="inline-flex items-center justify-center rounded-lg glass-card px-3 py-2 text-bear hover:bg-bear/5 hover:text-bear disabled:opacity-50 disabled:pointer-events-none transition-all gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear Feed
          </button>
        </div>
      </div>

      {/* Filter Tabs strip */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold select-none border-b border-border/40 pb-3">
        {[
          { key: "all", label: "All Alerts" },
          { key: "signal", label: "Signals" },
          { key: "trade", label: "Trades" },
          { key: "risk", label: "Risk Limits" },
          { key: "system", label: "System Log" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key as "all" | "trade" | "signal" | "risk" | "system")}
            className={cn(
              "px-3 py-1.5 rounded-md transition-all border",
              filter === tab.key
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "border-border/60 hover:bg-accent text-muted-foreground hover:text-foreground glass-card",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications timeline list */}
      {filteredList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground glass-card">
          <Bell className="h-8 w-8 mx-auto text-muted-foreground/35 mb-3" />
          <p className="text-sm font-semibold">No notifications recorded</p>
          <p className="text-xs mt-1">
            Alerts will trigger dynamically as you trade or pause strategies.
          </p>
        </div>
      ) : (
        <div className="glass-card rounded-xl hover:border-primary/30 transition-all duration-300 group overflow-hidden shadow-sm divide-y divide-border/50 text-xs">
          {filteredList.map((n) => (
            <div
              key={n.id}
              className={cn(
                "p-4 flex gap-4 hover:bg-accent/30 transition-all justify-between items-start",
                !n.read ? "bg-accent/40 font-medium border-l-2 border-primary" : "",
              )}
            >
              <div className="flex gap-3 items-start">
                <div className="rounded-lg bg-background border border-border/60 p-2 shrink-0">
                  {getAlertIcon(n.type)}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">{n.title}</h4>
                  <p className="text-muted-foreground text-xs mt-1 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-muted-foreground/80 mt-2 block font-mono flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {new Date(n.timestamp).toLocaleString()}
                  </span>
                </div>
              </div>

              {!n.read && (
                <button
                  onClick={() => handleMarkRead(n.id)}
                  className="rounded-full bg-accent hover:bg-primary/20 hover:text-primary p-1.5 text-muted-foreground transition-all shrink-0"
                  title="Mark as Read"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
