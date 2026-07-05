import React from "react";
import { Stack } from "expo-router";
import { colors } from "@/theme";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="equipment" />
      <Stack.Screen name="level-choice" />
    </Stack>
  );
}
