import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/layouts/DashboardLayout";

// Import Pages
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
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
      </Routes>
    </BrowserRouter>
  );
}
