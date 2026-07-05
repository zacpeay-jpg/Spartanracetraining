import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { colors, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { useFoodLogStore, todayKey } from "@/store/foodLogStore";
import { calcDailyCalorieTarget, calcProteinTargetG } from "@/lib/calorie";
import type { MealSection } from "@/types";

const SECTIONS: { key: MealSection; label: string }[] = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
  { key: "snacks", label: "Snacks" },
];

export default function FuelIndex() {
  const router = useRouter();
  const profile = useProfileStore((s) => s.profile);
  const entries = useFoodLogStore((s) => s.entries);
  const removeEntry = useFoodLogStore((s) => s.removeEntry);

  const today = todayKey();
  const todaysEntries = entries.filter((e) => e.dateISO === today);
  const calorieTarget = calcDailyCalorieTarget(profile);
  const proteinTarget = calcProteinTargetG(profile);

  const totalCalories = todaysEntries.reduce((sum, e) => sum + e.food.calories, 0);
  const totalProtein = todaysEntries.reduce((sum, e) => sum + (e.food.proteinG ?? 0), 0);
  const remaining = calorieTarget - totalCalories;

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        FUEL
      </AppText>
      <AppText variant="h1" style={{ marginTop: 2 }}>
        Today
      </AppText>

      <Card style={styles.ringCard}>
        <ProgressRing progress={totalCalories / calorieTarget} size={180}>
          <AppText variant="hero">{totalCalories}</AppText>
          <AppText variant="caption" color={colors.textFaint}>
            of {calorieTarget} cal
          </AppText>
        </ProgressRing>
        <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.sm }}>
          {remaining >= 0 ? `${remaining} cal remaining` : `${Math.abs(remaining)} cal over`}
        </AppText>
        <AppText variant="bodySmall" color={colors.textFaint} style={{ marginTop: 2 }}>
          Protein: {Math.round(totalProtein)}g / {proteinTarget}g
        </AppText>
      </Card>

      {SECTIONS.map((section) => {
        const items = todaysEntries.filter((e) => e.section === section.key);
        const sectionCalories = items.reduce((sum, e) => sum + e.food.calories, 0);
        return (
          <View key={section.key} style={styles.section}>
            <SectionHeader
              title={`${section.label.toUpperCase()} · ${sectionCalories} CAL`}
              action={
                <Pressable onPress={() => router.push({ pathname: "/fuel/add", params: { section: section.key } })}>
                  <AppText variant="body" color={colors.accent}>
                    + Add
                  </AppText>
                </Pressable>
              }
            />
            {items.length === 0 ? (
              <AppText variant="bodySmall" color={colors.textFaint}>
                Nothing logged yet.
              </AppText>
            ) : (
              items.map((entry) => (
                <Pressable key={entry.id} onLongPress={() => removeEntry(entry.id)}>
                  <Card style={styles.foodRow}>
                    <View style={{ flex: 1 }}>
                      <AppText variant="body">{entry.food.name}</AppText>
                      {entry.food.proteinG ? (
                        <AppText variant="caption" color={colors.textFaint}>
                          {entry.food.proteinG}g protein
                        </AppText>
                      ) : null}
                    </View>
                    <AppText variant="body" color={colors.textDim}>
                      {entry.food.calories} cal
                    </AppText>
                  </Card>
                </Pressable>
              ))
            )}
          </View>
        );
      })}

      <Button label="Meal Plans" variant="secondary" onPress={() => router.push("/fuel/plans")} style={{ marginTop: spacing.md }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  ringCard: { alignItems: "center", marginTop: spacing.md, marginBottom: spacing.sm, paddingVertical: spacing.lg },
  section: { marginBottom: spacing.sm },
  foodRow: { flexDirection: "row", alignItems: "center", marginBottom: spacing.xxs },
});
