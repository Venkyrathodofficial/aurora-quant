import { loadState, saveState, Strategy } from "./state";

export function getStrategies(): Strategy[] {
  const state = loadState();
  return state.strategies;
}

export function toggleStrategy(id: string): {
  success: boolean;
  isActive: boolean;
  error?: string;
} {
  const state = loadState();
  const index = state.strategies.findIndex((s) => s.id === id);
  if (index === -1) {
    return { success: false, isActive: false, error: "Strategy not found" };
  }

  const newStatus = !state.strategies[index].isActive;
  state.strategies[index].isActive = newStatus;

  // Add a system notification about this toggle
  const message = `Strategy '${state.strategies[index].name}' has been ${newStatus ? "activated" : "deactivated"}.`;
  state.notifications = [
    {
      id: "not-" + Math.random().toString(36).substring(2, 9),
      type: "system",
      title: "Strategy Toggled",
      message,
      timestamp: new Date().toISOString(),
      read: false,
    },
    ...state.notifications,
  ];

  saveState(state);
  return { success: true, isActive: newStatus };
}
