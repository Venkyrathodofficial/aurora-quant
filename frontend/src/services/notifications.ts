import { loadState, saveState, Notification } from "./state";

export function getNotifications(): Notification[] {
  const state = loadState();
  return state.notifications;
}

export function markAsRead(id: string): { success: boolean } {
  const state = loadState();
  const index = state.notifications.findIndex((n) => n.id === id);
  if (index !== -1) {
    state.notifications[index].read = true;
    saveState(state);
  }
  return { success: true };
}

export function markAllNotificationsRead(): { success: boolean } {
  const state = loadState();
  state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
  saveState(state);
  return { success: true };
}

export function clearNotifications(): { success: boolean } {
  const state = loadState();
  state.notifications = [];
  saveState(state);
  return { success: true };
}
