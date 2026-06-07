import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, LineChart, Radio, Wallet, BookOpen, Layers,
  BarChart3, Brain, Bell, Settings as SettingsIcon,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter,
} from "@/components/ui/sidebar";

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
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (url: string) => (url === "/" ? pathname === "/" : pathname.startsWith(url));

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <Link to="/" className="flex items-center gap-2.5 px-2 py-2">
          <div className="relative h-8 w-8 shrink-0 rounded-md overflow-hidden" style={{ background: "var(--gradient-aurora)" }}>
            <div className="absolute inset-[2px] rounded-[4px] bg-sidebar flex items-center justify-center">
              <span className="aurora-text text-sm font-bold tracking-tight">CA</span>
            </div>
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-tight">CodeAurora</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Quant</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {main.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {system.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)} tooltip={item.title}>
                    <Link to={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-2 px-2 py-2 group-data-[collapsible=icon]:hidden">
          <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-xs font-semibold text-accent-foreground">AM</div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-medium">Alex Morgan</span>
            <span className="text-[10px] text-muted-foreground">Pro · Institutional</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
