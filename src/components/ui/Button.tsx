import React from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import { colors, radius, spacing, type } from "@/theme";
import { haptics } from "@/lib/haptics";

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "lg" | "md";
  disabled?: boolean;
  style?: ViewStyle;
  icon?: React.ReactNode;
  haptic?: boolean;
}

export function Button({
  label,
  onPress,
  variant = "primary",
  size = "lg",
  disabled,
  style,
  icon,
  haptic = true,
}: ButtonProps) {
  const handlePress = () => {
    if (haptic) haptics.tap();
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        size === "lg" ? styles.lg : styles.md,
        variantStyles[variant],
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <View style={styles.row}>
        {icon}
        <Text
          style={[
            styles.label,
            variant === "primary" ? styles.labelOnAccent : styles.labelDefault,
            variant === "danger" && styles.labelOnAccent,
          ]}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, ViewStyle> = {
  primary: { backgroundColor: colors.accent },
  secondary: { backgroundColor: colors.bgCardAlt, borderWidth: 1, borderColor: colors.border },
  ghost: { backgroundColor: "transparent" },
  danger: { backgroundColor: colors.danger },
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  lg: { paddingVertical: 18, paddingHorizontal: spacing.lg, minHeight: 56 },
  md: { paddingVertical: 12, paddingHorizontal: spacing.md, minHeight: 44 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  label: { ...type.h3, fontWeight: "700" },
  labelOnAccent: { color: colors.white },
  labelDefault: { color: colors.text },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
});
