import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { colors, radius, spacing } from "@/theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: "default" | "elevated";
}

export function Card({ children, style, variant = "default" }: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variant === "elevated" ? styles.elevated : styles.default,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
  },
  default: { backgroundColor: colors.bgCard, borderColor: colors.borderFaint },
  elevated: { backgroundColor: colors.bgCardAlt, borderColor: colors.border },
});
