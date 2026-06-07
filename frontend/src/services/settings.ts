import { loadState, saveState } from "./state";

export interface ProfileDetails {
  name: string;
  email: string;
  tier: string;
  joinedDate: string;
  defaultLeverage: number;
  maxLeverageLimit: number;
}

export interface SettingsPreferences {
  theme: "light" | "dark";
  tradeConfirmations: boolean;
  highVolatilityAlerts: boolean;
  systemAlerts: boolean;
  dashboardCompactView: boolean;
}

export function getProfileDetails(): ProfileDetails {
  return {
    name: "Alex Morgan",
    email: "alex.morgan@quantcapital.io",
    tier: "Pro · Institutional Member",
    joinedDate: "December 14, 2024",
    defaultLeverage: 10,
    maxLeverageLimit: 50,
  };
}

export function getPreferences(): SettingsPreferences {
  const state = loadState();
  return {
    theme: state.theme,
    tradeConfirmations: true,
    highVolatilityAlerts: true,
    systemAlerts: true,
    dashboardCompactView: false,
  };
}

export function savePreferences(prefs: Partial<SettingsPreferences>): { success: boolean } {
  const state = loadState();
  if (prefs.theme) {
    state.theme = prefs.theme;
  }
  // Simulated save of other flags
  saveState(state);
  return { success: true };
}
