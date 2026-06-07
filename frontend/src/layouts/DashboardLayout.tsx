import React from "react";
import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/lib/theme";

export function DashboardLayout() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-background relative overflow-hidden">
          {/* Background Glossy Glow Spots */}
          <div className="glow-circle absolute top-[-15%] left-[-10%] w-[55vw] h-[55vw] bg-primary/15" />
          <div className="glow-circle absolute bottom-[-20%] right-[-10%] w-[65vw] h-[65vw] bg-bull/10" />
          <div className="glow-circle absolute top-[25%] right-[15%] w-[40vw] h-[40vw] bg-primary/8" />

          <AppSidebar />
          <SidebarInset className="min-w-0 flex-1 relative z-10">
            <Outlet />
          </SidebarInset>
        </div>
        <Toaster />
      </SidebarProvider>
    </ThemeProvider>
  );
}
