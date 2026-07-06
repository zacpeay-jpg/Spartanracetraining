"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { MEAL_PLANS } from "@/data/mealPlans";

export function MealPlanList() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {MEAL_PLANS.map((plan) => {
        const open = openId === plan.id;
        return (
          <Card key={plan.id}>
            <button className="w-full text-left" onClick={() => setOpenId(open ? null : plan.id)}>
              <div className="flex items-center justify-between">
                <div className="font-medium text-ink">{plan.title}</div>
                <span className="text-ink-faint">{open ? "−" : "+"}</span>
              </div>
              <div className="mt-1 text-sm text-ink-dim">{plan.description}</div>
            </button>
            {open ? (
              <div className="mt-3 space-y-3 border-t border-border-faint pt-3">
                {plan.days.map((day) => (
                  <div key={day.day}>
                    {plan.days.length > 1 ? (
                      <div className="mb-1 text-xs uppercase tracking-wide text-ink-faint">{day.day}</div>
                    ) : null}
                    <div className="space-y-2">
                      {day.meals.map((meal) => (
                        <div key={meal.name}>
                          <div className="text-xs font-medium text-ink-dim">{meal.name}</div>
                          {meal.foods.map((food, i) => (
                            <div key={i} className="flex justify-between text-sm">
                              <span className="text-ink">{food.name}</span>
                              <span className="text-ink-faint">{food.calories} cal</span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </Card>
        );
      })}
    </div>
  );
}
