import React from "react";
import { StyleSheet, View } from "react-native";
import { Card } from "./Card";
import { AppText } from "./Text";
import { colors, spacing } from "@/theme";

interface StatTileProps {
  label: string;
  value: string;
  sublabel?: string;
  accent?: boolean;
}

export function StatTile({ label, value, sublabel, accent }: StatTileProps) {
  return (
    <Card style={styles.card}>
      <AppText variant="label" color={colors.textDim}>
        {label}
      </AppText>
      <AppText variant="h1" color={accent ? colors.accent : colors.text} style={styles.value}>
        {value}
      </AppText>
      {sublabel ? (
        <AppText variant="caption" color={colors.textFaint}>
          {sublabel}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: 2 },
  value: { marginTop: spacing.xxs },
});
