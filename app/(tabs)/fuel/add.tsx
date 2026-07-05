import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextField } from "@/components/ui/TextField";
import { ChoicePills } from "@/components/ui/ChoicePills";
import { colors, spacing } from "@/theme";
import { useFoodLogStore, todayKey } from "@/store/foodLogStore";
import { COMMON_FOODS } from "@/data/commonFoods";
import { generateId } from "@/lib/id";
import type { MealSection } from "@/types";
import { haptics } from "@/lib/haptics";

export default function AddFood() {
  const router = useRouter();
  const params = useLocalSearchParams<{ section?: string }>();
  const initialSection = (params.section as MealSection) ?? "snacks";

  const addEntry = useFoodLogStore((s) => s.addEntry);
  const recentFoods = useFoodLogStore((s) => s.recentFoods);

  const [section, setSection] = useState<MealSection>(initialSection);
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  const quickAdd = (food: { name: string; calories: number; proteinG?: number; carbsG?: number; fatG?: number }) => {
    haptics.success();
    addEntry(todayKey(), section, { id: generateId(), ...food });
    router.back();
  };

  const canAddCustom = name.trim().length > 0 && Number(calories) > 0;

  const addCustom = () => {
    quickAdd({
      name: name.trim(),
      calories: Math.round(Number(calories)),
      proteinG: protein ? Number(protein) : undefined,
      carbsG: carbs ? Number(carbs) : undefined,
      fatG: fat ? Number(fat) : undefined,
    });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="h1">Add Food</AppText>
        <Pressable onPress={() => router.back()}>
          <AppText variant="body" color={colors.textFaint}>
            Close
          </AppText>
        </Pressable>
      </View>

      <ChoicePills
        label="Meal"
        value={section}
        onChange={setSection}
        options={[
          { value: "breakfast", label: "Breakfast" },
          { value: "lunch", label: "Lunch" },
          { value: "dinner", label: "Dinner" },
          { value: "snacks", label: "Snacks" },
        ]}
      />

      {recentFoods.length > 0 ? (
        <>
          <AppText variant="label" color={colors.textDim} style={styles.sectionLabel}>
            RECENT
          </AppText>
          <View style={styles.chipList}>
            {recentFoods.map((f) => (
              <Pressable key={f.name} onPress={() => quickAdd(f)}>
                <Card style={styles.foodCard}>
                  <AppText variant="body">{f.name}</AppText>
                  <AppText variant="caption" color={colors.textFaint}>
                    {f.calories} cal
                  </AppText>
                </Card>
              </Pressable>
            ))}
          </View>
        </>
      ) : null}

      <AppText variant="label" color={colors.textDim} style={styles.sectionLabel}>
        COMMON FOODS
      </AppText>
      <View style={styles.chipList}>
        {COMMON_FOODS.map((f) => (
          <Pressable key={f.name} onPress={() => quickAdd(f)}>
            <Card style={styles.foodCard}>
              <AppText variant="body">{f.name}</AppText>
              <AppText variant="caption" color={colors.textFaint}>
                {f.calories} cal
              </AppText>
            </Card>
          </Pressable>
        ))}
      </View>

      <AppText variant="label" color={colors.textDim} style={styles.sectionLabel}>
        CUSTOM FOOD
      </AppText>
      <TextField label="Name" value={name} onChangeText={setName} placeholder="e.g. Trail mix" />
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <TextField label="Calories" value={calories} onChangeText={setCalories} keyboardType="number-pad" />
        </View>
        <View style={{ flex: 1 }}>
          <TextField label="Protein (g)" value={protein} onChangeText={setProtein} keyboardType="number-pad" />
        </View>
      </View>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <TextField label="Carbs (g)" value={carbs} onChangeText={setCarbs} keyboardType="number-pad" />
        </View>
        <View style={{ flex: 1 }}>
          <TextField label="Fat (g)" value={fat} onChangeText={setFat} keyboardType="number-pad" />
        </View>
      </View>
      <Button label="Add Custom Food" onPress={addCustom} disabled={!canAddCustom} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
  sectionLabel: { marginTop: spacing.md, marginBottom: spacing.xs },
  chipList: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
  foodCard: { minWidth: 140 },
  row: { flexDirection: "row", gap: spacing.sm },
});
