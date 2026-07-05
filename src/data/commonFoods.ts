import type { FoodItem } from "@/types";

export const COMMON_FOODS: Omit<FoodItem, "id">[] = [
  { name: "Chicken breast (6oz)", calories: 280, proteinG: 52, carbsG: 0, fatG: 6 },
  { name: "Egg (1 large)", calories: 70, proteinG: 6, carbsG: 0, fatG: 5 },
  { name: "Greek yogurt (1 cup)", calories: 150, proteinG: 20, carbsG: 9, fatG: 4 },
  { name: "Brown rice (1 cup cooked)", calories: 215, proteinG: 5, carbsG: 45, fatG: 2 },
  { name: "White rice (1 cup cooked)", calories: 205, proteinG: 4, carbsG: 45, fatG: 0 },
  { name: "Banana", calories: 105, proteinG: 1, carbsG: 27, fatG: 0 },
  { name: "Apple", calories: 95, proteinG: 0, carbsG: 25, fatG: 0 },
  { name: "Protein shake (1 scoop)", calories: 150, proteinG: 25, carbsG: 5, fatG: 3 },
  { name: "Peanut butter (2 tbsp)", calories: 190, proteinG: 8, carbsG: 7, fatG: 16 },
  { name: "Oatmeal (1/2 cup dry)", calories: 150, proteinG: 5, carbsG: 27, fatG: 3 },
  { name: "Whole wheat toast (1 slice)", calories: 80, proteinG: 3, carbsG: 14, fatG: 1 },
  { name: "Almonds (1oz)", calories: 165, proteinG: 6, carbsG: 6, fatG: 14 },
  { name: "Salmon fillet (6oz)", calories: 350, proteinG: 40, carbsG: 0, fatG: 20 },
  { name: "Sweet potato (medium)", calories: 115, proteinG: 2, carbsG: 27, fatG: 0 },
  { name: "Broccoli (1 cup)", calories: 55, proteinG: 4, carbsG: 11, fatG: 0 },
  { name: "Avocado (1/2)", calories: 120, proteinG: 1, carbsG: 6, fatG: 11 },
  { name: "Ground beef 90/10 (4oz)", calories: 200, proteinG: 22, carbsG: 0, fatG: 12 },
  { name: "Black beans (1 cup)", calories: 227, proteinG: 15, carbsG: 40, fatG: 1 },
  { name: "Milk, 2% (1 cup)", calories: 122, proteinG: 8, carbsG: 12, fatG: 5 },
  { name: "Cottage cheese (1 cup)", calories: 220, proteinG: 25, carbsG: 8, fatG: 9 },
];
