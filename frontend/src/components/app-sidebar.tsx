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
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  const state = useBackend();
  const unreadCount = useMemo(() => {
    return state.notifications.filter((n) => !n.read).length;
  }, [state]);

  return (
    <Sidebar collapsible="icon" className="border-r border-border/40 bg-sidebar/55 backdrop-blur-2xl">
      {/* Premium Header Branding */}
      <SidebarHeader className="border-b border-border/40 py-4">
        <Link to="/" className="flex items-center gap-3 px-3 py-1.5 transition-all">
          <div className="relative h-8 w-8 shrink-0 rounded-lg overflow-hidden flex items-center justify-center bg-primary text-primary-foreground font-bold tracking-tight text-xs shadow-md">
            <span className="relative z-10 font-sans tracking-wide">CA</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary/90 to-accent opacity-90" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-xs font-bold text-foreground tracking-tight">CodeAurora</span>
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground mt-0.5">
              Quant Workstation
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
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                    className="transition-all py-2.5"
                  >
                    <Link
                      to={item.url}
                      className="flex items-center gap-3 font-semibold text-xs text-muted-foreground hover:text-foreground"
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      <span>{item.title}</span>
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
      <SidebarFooter className="border-t border-border/30 py-3 bg-accent/5 backdrop-blur-md">
        <div className="flex items-center gap-3 px-3 py-1 group-data-[collapsible=icon]:hidden select-none">
          <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0 shadow-sm font-mono">
            AM
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-bold text-foreground">Alex Morgan</span>
            <span className="text-[9px] text-muted-foreground mt-0.5 block flex items-center gap-1 font-semibold uppercase tracking-wider">
              <ShieldCheck className="h-3 w-3 text-bull shrink-0" /> Pro Member
            </span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
