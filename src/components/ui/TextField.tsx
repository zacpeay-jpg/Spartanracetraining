import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { AppText } from "./Text";
import { colors, radius, spacing } from "@/theme";

interface TextFieldProps extends TextInputProps {
  label: string;
  suffix?: string;
}

export function TextField({ label, suffix, style, ...rest }: TextFieldProps) {
  return (
    <View style={styles.wrap}>
      <AppText variant="label" color={colors.textDim}>
        {label}
      </AppText>
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={colors.textFaint}
          {...rest}
        />
        {suffix ? (
          <AppText variant="body" color={colors.textDim} style={styles.suffix}>
            {suffix}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.xxs,
    paddingHorizontal: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    paddingVertical: 14,
  },
  suffix: { paddingLeft: spacing.xs },
});
