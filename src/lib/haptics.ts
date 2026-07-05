import * as Haptics from "expo-haptics";
import { useSettingsStore } from "@/store/settingsStore";

function enabled(): boolean {
  return useSettingsStore.getState().settings.hapticsEnabled;
}

export const haptics = {
  start: () => {
    if (enabled()) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  },
  stop: () => {
    if (enabled()) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  },
  tap: () => {
    if (enabled()) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },
  success: () => {
    if (enabled()) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },
  warning: () => {
    if (enabled()) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  },
};
