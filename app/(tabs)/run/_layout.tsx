import React from "react";
import { Stack } from "expo-router";
import { colors } from "@/theme";

export default function RunLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="active" options={{ presentation: "fullScreenModal" }} />
      <Stack.Screen name="manual" options={{ presentation: "modal" }} />
    </Stack>
  );
}
