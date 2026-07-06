"use client";

import { useMemo, useState } from "react";
import { useUser, useProfile, useFoods } from "@/lib/hooks";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { Card } from "@/components/ui/Card";
import { CalorieRing } from "@/components/CalorieRing";
import { AddFoodForm } from "@/components/AddFoodForm";
import { MealPlanList } from "@/components/MealPlanList";
import { calcDailyCalorieTarget, calcProteinTargetG } from "@/lib/calorie";
import { todayISODate } from "@/lib/date";
import type { MealSection } from "@/lib/supabase/database.types";

const MEALS: { key: MealSection; label: string }[] = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "dinner", label: "Dinner" },
  { key: "snack", label: "Snacks" },
];

export default function FuelPage() {
  const { notify } = useToast();
  const user = useUser();
  const todayISO = todayISODate();
  const { data: profile, isLoading: profileLoading } = useProfile(user?.id);
  const { data: foods = [], isLoading: foodsLoading, mutate } = useFoods(user?.id, todayISO);
  const [activeMeal, setActiveMeal] = useState<MealSection | null>(null);

  const calorieTarget = profile
    ? calcDailyCalorieTarget({
        weightLb: profile.weight_lb,
        heightIn: profile.height_in,
        age: profile.age,
        sex: profile.sex,
        level: profile.level,
        goal: profile.goal,
      })
    : 0;
  const proteinTarget = profile ? calcProteinTargetG({ weightLb: profile.weight_lb }) : 0;

  const totalCalories = foods.reduce((sum, f) => sum + f.calories, 0);
  const totalProtein = useMemo(() => foods.reduce((sum, f) => sum + f.protein, 0), [foods]);

  async function addFood(meal: MealSection, name: string, calories: number, protein: number) {
    if (!user) return;
    const optimistic = { id: `optimistic-${Date.now()}`, user_id: user.id, date: todayISO, meal, name, calories, protein };
    await mutate([...foods, optimistic], { revalidate: false });
    try {
      const supabase = createClient();
      const { error } = await supabase.from("foods").insert({ user_id: user.id, date: todayISO, meal, name, calories, protein });
      if (error) throw error;
      await mutate();
      notify("Food logged.", "success");
    } catch (err) {
      await mutate();
      notify(err instanceof Error ? err.message : "Couldn't log that food.", "error");
    }
    setActiveMeal(null);
  }

  async function removeFood(id: string) {
    if (!user) return;
    await mutate(foods.filter((f) => f.id !== id), { revalidate: false });
    try {
      const supabase = createClient();
      const { error } = await supabase.from("foods").delete().eq("id", id);
      if (error) throw error;
      await mutate();
    } catch (err) {
      await mutate();
      notify(err instanceof Error ? err.message : "Couldn't remove that food.", "error");
    }
  }

  if (!user || profileLoading || !profile) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  return (
    <main className="px-5 pt-6 pb-4">
      <div className="text-xs uppercase tracking-wide text-accent">Fuel</div>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">Today&apos;s Fuel</h1>

      <Card className="mt-4 flex items-center gap-4">
        <CalorieRing consumed={totalCalories} target={calorieTarget} size={120} />
        <div>
          <div className="text-sm text-ink-dim">Protein</div>
          <div className="text-xl font-semibold text-ink">
            {Math.round(totalProtein)}
            <span className="text-sm text-ink-dim"> / {proteinTarget}g</span>
          </div>
        </div>
      </Card>

      <div className="mt-5 space-y-3">
        {foodsLoading ? (
          <div className="h-24 animate-pulse rounded-card bg-bg-card" />
        ) : (
          MEALS.map((meal) => {
            const mealFoods = foods.filter((f) => f.meal === meal.key);
            const mealCalories = mealFoods.reduce((s, f) => s + f.calories, 0);
            return (
              <Card key={meal.key}>
                <div className="flex items-center justify-between">
                  <div className="font-medium text-ink">{meal.label}</div>
                  <div className="text-sm text-ink-dim">{mealCalories} cal</div>
                </div>
                {mealFoods.length > 0 ? (
                  <div className="mt-2 space-y-1">
                    {mealFoods.map((f) => (
                      <div key={f.id} className="flex items-center justify-between text-sm">
                        <span className="text-ink">{f.name}</span>
                        <div className="flex items-center gap-2 text-ink-faint">
                          <span>{f.calories} cal</span>
                          <button onClick={() => removeFood(f.id)} className="text-ink-faint" aria-label="Remove">
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
                {activeMeal === meal.key ? (
                  <AddFoodForm
                    onAdd={(name, cal, protein) => addFood(meal.key, name, cal, protein)}
                    onCancel={() => setActiveMeal(null)}
                  />
                ) : (
                  <button
                    className="mt-2 text-sm text-accent"
                    onClick={() => setActiveMeal(meal.key)}
                  >
                    + Add food
                  </button>
                )}
              </Card>
            );
          })
        )}
      </div>

      <div className="mt-6">
        <div className="mb-2 text-xs uppercase tracking-wide text-ink-dim">Meal Plans</div>
        <MealPlanList />
      </div>
    </main>
  );
}
