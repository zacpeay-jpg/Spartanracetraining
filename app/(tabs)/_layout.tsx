import React from "react";
import { Tabs } from "expo-router";
import { Platform, Text } from "react-native";
import { colors } from "@/theme";

function TabIcon({ symbol, focused }: { symbol: string; focused: boolean }) {
  return (
    <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.55 }}>{symbol}</Text>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          backgroundColor: colors.bgElevated,
          borderTopColor: colors.border,
          height: Platform.select({ ios: 86, default: 64 }),
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", tabBarIcon: ({ focused }) => <TabIcon symbol="⌂" focused={focused} /> }}
      />
      <Tabs.Screen
        name="train"
        options={{ title: "Train", tabBarIcon: ({ focused }) => <TabIcon symbol="⛏" focused={focused} /> }}
      />
      <Tabs.Screen
        name="run"
        options={{ title: "Run", tabBarIcon: ({ focused }) => <TabIcon symbol="▶" focused={focused} /> }}
      />
      <Tabs.Screen
        name="fuel"
        options={{ title: "Fuel", tabBarIcon: ({ focused }) => <TabIcon symbol="◆" focused={focused} /> }}
      />
      <Tabs.Screen
        name="progress"
        options={{ title: "Progress", tabBarIcon: ({ focused }) => <TabIcon symbol="◉" focused={focused} /> }}
      />
    </Tabs>
  );
}
