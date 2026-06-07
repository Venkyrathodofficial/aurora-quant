import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  LineChart,
  Radio,
  Wallet,
  BookOpen,
  Layers,
  BarChart3,
  Brain,
  Bell,
  Settings as SettingsIcon,
  ShieldCheck,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useBackend } from "@/hooks/useBackend";
import { useMemo } from "react";
import { getNotifications } from "@/services/notifications";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const main = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Markets", url: "/markets", icon: LineChart },
  { title: "Signals", url: "/signals", icon: Radio },
  { title: "Paper Trading", url: "/paper-trading", icon: Wallet },
  { title: "Trade Journal", url: "/journal", icon: BookOpen },
  { title: "Strategies", url: "/strategies", icon: Layers },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "AI Market Analyst", url: "/ai-analyst", icon: Brain },
];

const system = [
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Settings", url: "/settings", icon: SettingsIcon },
];

export function AppSidebar() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  const state = useBackend();
  const unreadCount = useMemo(() => {
    return state.notifications.filter((n) => !n.read).length;
  }, [state]);

  return (
    <Sidebar collapsible="icon" className="border-r border-border/40 bg-sidebar/55 backdrop-blur-2xl">
      {/* Premium Header Branding */}
      <SidebarHeader className="border-b border-border/40 py-5">
        <Link to="/" className="flex items-center gap-3 px-3 py-1.5 transition-all">
          <div className="relative h-8 w-8 shrink-0 flex items-center justify-center text-primary-foreground">
            {/* Abstract logo mark for Quantix */}
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-primary">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-[15px] font-bold text-foreground tracking-tight">Quantix</span>
            <span className="text-[9px] font-medium text-muted-foreground mt-0.5">
              AI-Powered Trading
            </span>
          </div>
        </Link>
      </SidebarHeader>

      {/* Navigation Groups */}
      <SidebarContent className="px-2 pt-2">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-3 select-none">
            Intelligence Center
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-1">
            <SidebarMenu>
              {main.map((item) => (
                <SidebarMenuItem key={item.url} className="relative">
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className={cn(
                      "transition-all py-2.5 rounded-lg group",
                      isActive(item.url) 
                        ? "bg-gradient-to-r from-primary/20 to-transparent border border-primary/30 shadow-[0_0_15px_rgba(255,255,255,0.05)_inset,0_0_15px_var(--color-primary)] text-white" 
                        : "hover:bg-accent/50"
                    )}
                  >
                    <Link
                      to={item.url}
                      className="flex items-center gap-3 font-medium text-xs w-full"
                    >
                      <item.icon className={cn("h-4 w-4 shrink-0", isActive(item.url) ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
                      <span className={cn(isActive(item.url) ? "text-white font-bold" : "text-muted-foreground group-hover:text-foreground")}>{item.title}</span>
                      {isActive(item.url) && <div className="absolute right-2 top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-full shadow-[0_0_8px_var(--color-primary)]"></div>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-2">
          <SidebarGroupLabel className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider px-3 select-none">
            Configuration
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-1">
            <SidebarMenu>
              {system.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="transition-all py-2.5"
                  >
                    <Link
                      to={item.url}
                      className="flex items-center gap-3 font-semibold text-xs text-muted-foreground hover:text-foreground w-full"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span className="flex-1">{item.title}</span>
                      {item.title === "Notifications" && unreadCount > 0 && (
                        <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary-foreground select-none shrink-0">
                          {unreadCount}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Account Info Footer */}
      <SidebarFooter className="border-t border-border/30 py-4 bg-transparent">
        <div className="flex flex-col gap-1 px-3 py-1 group-data-[collapsible=icon]:hidden select-none">
          <span className="text-sm font-semibold text-foreground">Welcome Back,</span>
          <span className="text-[11px] font-bold text-white truncate w-full mt-0.5">
            {user?.email ? user.email.split('@')[0] : "Jason"}
          </span>
          <span className="text-[9px] text-muted-foreground mt-1 block flex items-center gap-1 font-medium">
            Last login: Just now
          </span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
