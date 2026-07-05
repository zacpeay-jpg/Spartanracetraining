import React from "react";
import { AppText } from "./Text";
import { colors } from "@/theme";

interface TimerDisplayProps {
  totalSeconds: number;
  showTenths?: boolean;
  color?: string;
}

export function formatTimer(totalSeconds: number, showTenths = false): string {
  const clamped = Math.max(0, totalSeconds);
  const m = Math.floor(clamped / 60);
  const s = Math.floor(clamped % 60);
  if (showTenths) {
    const tenths = Math.floor((clamped * 10) % 10);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${tenths}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function TimerDisplay({ totalSeconds, showTenths, color }: TimerDisplayProps) {
  return (
    <AppText variant="hero" color={color ?? colors.text}>
      {formatTimer(totalSeconds, showTenths)}
    </AppText>
  );
}
