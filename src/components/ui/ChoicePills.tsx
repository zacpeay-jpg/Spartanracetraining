import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "./Text";
import { colors, radius, spacing } from "@/theme";
import { haptics } from "@/lib/haptics";

interface Option<T extends string> {
  value: T;
  label: string;
}

interface ChoicePillsProps<T extends string> {
  label?: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function ChoicePills<T extends string>({ label, options, value, onChange }: ChoicePillsProps<T>) {
  return (
    <View style={styles.wrap}>
      {label ? (
        <AppText variant="label" color={colors.textDim} style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View style={styles.row}>
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <Pressable
              key={opt.value}
              onPress={() => {
                haptics.tap();
                onChange(opt.value);
              }}
              style={[styles.pill, active && styles.pillActive]}
            >
              <AppText
                variant="bodySmall"
                color={active ? colors.white : colors.textDim}
                style={active ? styles.textActive : undefined}
              >
                {opt.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  label: { marginBottom: spacing.xxs },
  row: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  pill: {
    paddingVertical: 10,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  textActive: { fontWeight: "700" },
});
