import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "./Text";
import { colors, radius, spacing } from "@/theme";
import { haptics } from "@/lib/haptics";

interface CounterProps {
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
}

export function Counter({ value, onChange, step = 1, min = 0 }: CounterProps) {
  return (
    <View style={styles.row}>
      <Pressable
        style={styles.btn}
        onPress={() => {
          haptics.tap();
          onChange(Math.max(min, value - step));
        }}
      >
        <AppText variant="h1" color={colors.text}>
          −
        </AppText>
      </Pressable>
      <AppText variant="hero" style={styles.value}>
        {value}
      </AppText>
      <Pressable
        style={[styles.btn, styles.btnAccent]}
        onPress={() => {
          haptics.tap();
          onChange(value + step);
        }}
      >
        <AppText variant="h1" color={colors.white}>
          +
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: spacing.lg },
  value: { minWidth: 120, textAlign: "center" },
  btn: {
    width: 64,
    height: 64,
    borderRadius: radius.pill,
    backgroundColor: colors.bgCardAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  btnAccent: { backgroundColor: colors.accent, borderColor: colors.accent },
});
