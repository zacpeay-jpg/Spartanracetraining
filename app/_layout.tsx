import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useProfileStore } from "@/store/profileStore";
import { useSyncReducedMotion } from "@/lib/useReducedMotion";
import { colors } from "@/theme";

const ALLOWED_WITHOUT_ONBOARDING = ["onboarding", "exam"];

function useOnboardingGate(): boolean {
  const hasHydrated = useProfileStore((s) => s.hasHydrated);
  const onboardingComplete = useProfileStore((s) => s.profile.onboardingComplete);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) return;
    const root = segments[0] ?? "";
    const inAllowedGroup = ALLOWED_WITHOUT_ONBOARDING.includes(root);

    if (!onboardingComplete && !inAllowedGroup) {
      router.replace("/onboarding");
    } else if (onboardingComplete && root === "onboarding") {
      router.replace("/");
    }
  }, [hasHydrated, onboardingComplete, segments, router]);

  return hasHydrated;
}

export default function RootLayout() {
  useSyncReducedMotion();
  const hasHydrated = useOnboardingGate();

  if (!hasHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="exam" options={{ presentation: "modal" }} />
        <Stack.Screen
          name="settings"
          options={{ presentation: "modal", headerShown: true, title: "Settings", headerStyle: { backgroundColor: colors.bg }, headerTintColor: colors.text }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
