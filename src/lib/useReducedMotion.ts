import { useEffect } from "react";
import { AccessibilityInfo } from "react-native";
import { useSettingsStore } from "@/store/settingsStore";

/** Syncs the OS "Reduce Motion" accessibility setting into our settings store on mount and on change. */
export function useSyncReducedMotion() {
  const setReducedMotion = useSettingsStore((s) => s.setReducedMotion);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReducedMotion(enabled);
    });
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", (enabled) => {
      setReducedMotion(enabled);
    });
    return () => {
      mounted = false;
      sub.remove();
    };
  }, [setReducedMotion]);
}
