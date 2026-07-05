export interface PlanFood {
  name: string;
  calories: number;
  proteinG?: number;
  carbsG?: number;
  fatG?: number;
}

export interface PlanMeal {
  name: string;
  foods: PlanFood[];
}

export interface PlanDay {
  day: string;
  meals: PlanMeal[];
}

export interface MealPlan {
  id: string;
  title: string;
  description: string;
  days: PlanDay[];
}

/**
 * Starter templates. Add your own plans here following the same
 * MealPlan -> PlanDay -> PlanMeal -> PlanFood shape; the Fuel tab renders
 * whatever is in this array automatically.
 */
export const MEAL_PLANS: MealPlan[] = [
  {
    id: "high-protein-basics",
    title: "High-Protein Basics",
    description: "Simple, repeatable meals built around lean protein — good for cutting or maintenance.",
    days: [
      {
        day: "Any Day",
        meals: [
          {
            name: "Breakfast",
            foods: [
              { name: "Greek yogurt (1 cup)", calories: 150, proteinG: 20, carbsG: 9, fatG: 4 },
              { name: "Berries (1 cup)", calories: 85, proteinG: 1, carbsG: 21, fatG: 0 },
              { name: "Granola (1/4 cup)", calories: 120, proteinG: 3, carbsG: 18, fatG: 4 },
            ],
          },
          {
            name: "Lunch",
            foods: [
              { name: "Grilled chicken breast (6oz)", calories: 280, proteinG: 52, carbsG: 0, fatG: 6 },
              { name: "Brown rice (1 cup)", calories: 215, proteinG: 5, carbsG: 45, fatG: 2 },
              { name: "Mixed vegetables (1 cup)", calories: 60, proteinG: 3, carbsG: 12, fatG: 0 },
            ],
          },
          {
            name: "Dinner",
            foods: [
              { name: "Salmon fillet (6oz)", calories: 350, proteinG: 40, carbsG: 0, fatG: 20 },
              { name: "Sweet potato (medium)", calories: 115, proteinG: 2, carbsG: 27, fatG: 0 },
              { name: "Steamed broccoli (1 cup)", calories: 55, proteinG: 4, carbsG: 11, fatG: 0 },
            ],
          },
          {
            name: "Snacks",
            foods: [
              { name: "Protein shake", calories: 150, proteinG: 25, carbsG: 5, fatG: 3 },
              { name: "Almonds (1oz)", calories: 165, proteinG: 6, carbsG: 6, fatG: 14 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "family-dinner-friendly",
    title: "Family Dinner Friendly",
    description: "Meals everyone at the table will eat, with training-friendly portions for you.",
    days: [
      {
        day: "Any Day",
        meals: [
          {
            name: "Breakfast",
            foods: [
              { name: "Scrambled eggs (3)", calories: 220, proteinG: 19, carbsG: 2, fatG: 15 },
              { name: "Whole wheat toast (2 slices)", calories: 160, proteinG: 6, carbsG: 28, fatG: 2 },
            ],
          },
          {
            name: "Lunch",
            foods: [
              { name: "Turkey sandwich", calories: 380, proteinG: 28, carbsG: 40, fatG: 12 },
              { name: "Apple", calories: 95, proteinG: 0, carbsG: 25, fatG: 0 },
            ],
          },
          {
            name: "Dinner",
            foods: [
              { name: "Spaghetti with meat sauce (family recipe)", calories: 520, proteinG: 30, carbsG: 60, fatG: 16 },
              { name: "Side salad", calories: 70, proteinG: 2, carbsG: 8, fatG: 4 },
            ],
          },
          {
            name: "Snacks",
            foods: [{ name: "String cheese", calories: 80, proteinG: 7, carbsG: 1, fatG: 6 }],
          },
        ],
      },
    ],
  },
  {
    id: "cutting-week",
    title: "Cutting Week",
    description: "A lower-calorie, higher-volume template for a focused week leaning out before race day.",
    days: [
      {
        day: "Any Day",
        meals: [
          {
            name: "Breakfast",
            foods: [
              { name: "Egg whites (6)", calories: 100, proteinG: 22, carbsG: 1, fatG: 0 },
              { name: "Oatmeal (1/2 cup dry)", calories: 150, proteinG: 5, carbsG: 27, fatG: 3 },
            ],
          },
          {
            name: "Lunch",
            foods: [
              { name: "Grilled chicken breast (5oz)", calories: 230, proteinG: 43, carbsG: 0, fatG: 5 },
              { name: "Large mixed salad + vinaigrette", calories: 180, proteinG: 4, carbsG: 14, fatG: 12 },
            ],
          },
          {
            name: "Dinner",
            foods: [
              { name: "White fish fillet (6oz)", calories: 220, proteinG: 40, carbsG: 0, fatG: 6 },
              { name: "Roasted vegetables (1.5 cups)", calories: 110, proteinG: 4, carbsG: 20, fatG: 2 },
            ],
          },
          {
            name: "Snacks",
            foods: [{ name: "Protein shake", calories: 150, proteinG: 25, carbsG: 5, fatG: 3 }],
          },
        ],
      },
    ],
  },
];
