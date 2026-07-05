import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Card } from "@/components/ui/Card";
import { colors, spacing } from "@/theme";
import { MEAL_PLANS } from "@/data/mealPlans";

export default function MealPlans() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = MEAL_PLANS.find((p) => p.id === selectedId) ?? null;

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="h1">{selected ? selected.title : "Meal Plans"}</AppText>
        <Pressable onPress={() => (selected ? setSelectedId(null) : router.back())}>
          <AppText variant="body" color={colors.textFaint}>
            {selected ? "Back" : "Close"}
          </AppText>
        </Pressable>
      </View>

      {!selected ? (
        <View style={{ gap: spacing.sm }}>
          {MEAL_PLANS.map((plan) => (
            <Pressable key={plan.id} onPress={() => setSelectedId(plan.id)}>
              <Card>
                <AppText variant="h3">{plan.title}</AppText>
                <AppText variant="bodySmall" color={colors.textDim} style={{ marginTop: 4 }}>
                  {plan.description}
                </AppText>
              </Card>
            </Pressable>
          ))}
          <AppText variant="caption" color={colors.textFaint} style={{ marginTop: spacing.sm }}>
            Add your own plans in src/data/mealPlans.ts — they'll show up here automatically.
          </AppText>
        </View>
      ) : (
        <View style={{ gap: spacing.md }}>
          {selected.days.map((day) => (
            <View key={day.day}>
              <AppText variant="label" color={colors.textDim} style={{ marginBottom: spacing.xs }}>
                {day.day.toUpperCase()}
              </AppText>
              {day.meals.map((meal) => {
                const mealCalories = meal.foods.reduce((s, f) => s + f.calories, 0);
                return (
                  <Card key={meal.name} style={{ marginBottom: spacing.xs }}>
                    <AppText variant="h3">
                      {meal.name} · {mealCalories} cal
                    </AppText>
                    {meal.foods.map((food) => (
                      <View key={food.name} style={styles.foodRow}>
                        <AppText variant="bodySmall" color={colors.textDim} style={{ flex: 1 }}>
                          {food.name}
                        </AppText>
                        <AppText variant="caption" color={colors.textFaint}>
                          {food.calories} cal
                        </AppText>
                      </View>
                    ))}
                  </Card>
                );
              })}
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  foodRow: { flexDirection: "row", justifyContent: "space-between", paddingTop: 4 },
});
