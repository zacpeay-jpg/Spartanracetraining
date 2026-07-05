import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Card } from "@/components/ui/Card";
import { colors, spacing } from "@/theme";
import { EXERCISES } from "@/data/exercises";
import { EQUIPMENT_META } from "@/data/equipment";

const CATEGORY_LABELS: Record<string, string> = {
  run: "Running",
  strength: "Strength",
  grip: "Grip",
  power: "Power / Work Capacity",
  carry: "Carry",
  mobility: "Mobility",
};

export default function ExerciseLibrary() {
  const router = useRouter();
  const categories = Array.from(new Set(EXERCISES.map((e) => e.category)));

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="h1">Exercise Library</AppText>
        <Pressable onPress={() => router.back()}>
          <AppText variant="body" color={colors.textFaint}>
            Close
          </AppText>
        </Pressable>
      </View>

      {categories.map((cat) => (
        <View key={cat} style={styles.section}>
          <AppText variant="label" color={colors.textDim} style={styles.sectionLabel}>
            {CATEGORY_LABELS[cat] ?? cat}
          </AppText>
          {EXERCISES.filter((e) => e.category === cat).map((ex) => {
            const equipMeta = ex.equipmentRequired
              ? EQUIPMENT_META.find((m) => m.key === ex.equipmentRequired)
              : null;
            const subDef = ex.substituteId ? EXERCISES.find((e) => e.id === ex.substituteId) : null;
            return (
              <Card key={ex.id} style={styles.card}>
                <AppText variant="h3">{ex.name}</AppText>
                <AppText variant="bodySmall" color={colors.textDim} style={{ marginTop: 4 }}>
                  {ex.description}
                </AppText>
                {equipMeta ? (
                  <AppText variant="caption" color={colors.textFaint} style={{ marginTop: 4 }}>
                    Requires: {equipMeta.label}
                    {subDef ? ` · Sub: ${subDef.name}` : ""}
                  </AppText>
                ) : null}
              </Card>
            );
          })}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  section: { marginBottom: spacing.md },
  sectionLabel: { marginBottom: spacing.xs },
  card: { marginBottom: spacing.xs },
});
