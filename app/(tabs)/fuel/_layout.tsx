import React from "react";
import { Stack } from "expo-router";
import { colors } from "@/theme";

export default function FuelLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add" options={{ presentation: "modal" }} />
      <Stack.Screen name="plans" options={{ presentation: "modal" }} />
    </Stack>
  );
}
