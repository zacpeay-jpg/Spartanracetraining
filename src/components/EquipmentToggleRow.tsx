import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppText } from "@/components/ui/Text";
import { colors, radius, spacing } from "@/theme";
import { haptics } from "@/lib/haptics";
import type { EquipmentStatus } from "@/types";

interface EquipmentToggleRowProps {
  label: string;
  description: string;
  status: EquipmentStatus;
  onChange: (status: EquipmentStatus) => void;
}

export function EquipmentToggleRow({ label, description, status, onChange }: EquipmentToggleRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.textCol}>
        <AppText variant="h3">{label}</AppText>
        <AppText variant="caption" color={colors.textFaint}>
          {description}
        </AppText>
      </View>
      <View style={styles.toggle}>
        {(["have", "na"] as EquipmentStatus[]).map((opt) => {
          const active = status === opt;
          return (
            <Pressable
              key={opt}
              onPress={() => {
                haptics.tap();
                onChange(opt);
              }}
              style={[styles.toggleBtn, active && (opt === "have" ? styles.haveActive : styles.naActive)]}
            >
              <AppText
                variant="bodySmall"
                color={active ? colors.white : colors.textDim}
                style={active ? { fontWeight: "700" } : undefined}
              >
                {opt === "have" ? "Have" : "N/A"}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderFaint,
  },
  textCol: { flex: 1, paddingRight: spacing.sm, gap: 2 },
  toggle: { flexDirection: "row", backgroundColor: colors.bgCard, borderRadius: radius.pill, padding: 3, gap: 3 },
  toggleBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: radius.pill },
  haveActive: { backgroundColor: colors.success },
  naActive: { backgroundColor: colors.mud },
});
