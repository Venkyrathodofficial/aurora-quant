import React from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

// Import Pages
import { LoginView } from "@/pages/LoginView";
import { DashboardView } from "@/pages/DashboardView";
import { MarketsView } from "@/pages/MarketsView";
import { SignalsView } from "@/pages/SignalsView";
import { PaperTradingView } from "@/pages/PaperTradingView";
import { TradeJournalView } from "@/pages/TradeJournalView";
import { StrategiesView } from "@/pages/StrategiesView";
import { AnalyticsView } from "@/pages/AnalyticsView";
import { AiAnalystView } from "@/pages/AiAnalystView";
import { NotificationsView } from "@/pages/NotificationsView";
import { SettingsView } from "@/pages/SettingsView";

function ProtectedRoute() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginView />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              {/* Main workspace dashboards */}
              <Route path="/" element={<DashboardView />} />
              <Route path="/markets" element={<MarketsView />} />
              <Route path="/signals" element={<SignalsView />} />
              <Route path="/paper-trading" element={<PaperTradingView />} />
              <Route path="/journal" element={<TradeJournalView />} />
              <Route path="/strategies" element={<StrategiesView />} />
              <Route path="/analytics" element={<AnalyticsView />} />
              <Route path="/ai-analyst" element={<AiAnalystView />} />
              <Route path="/notifications" element={<NotificationsView />} />
              <Route path="/settings" element={<SettingsView />} />
              
              {/* Default redirect wrapper */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
