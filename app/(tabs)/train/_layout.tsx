import React from "react";
import { Stack } from "expo-router";
import { colors } from "@/theme";

export default function TrainLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="library" options={{ presentation: "modal" }} />
      <Stack.Screen name="player/[templateId]" options={{ presentation: "fullScreenModal" }} />
    </Stack>
  );
}
