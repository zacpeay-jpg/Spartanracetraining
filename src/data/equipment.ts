import type { EquipmentKey } from "@/lib/supabase/database.types";

export const EQUIPMENT_META: { key: EquipmentKey; label: string; description: string }[] = [
  { key: "pullUpBar", label: "Pull-Up Bar", description: "Doorway, rack, or outdoor bar." },
  { key: "dumbbells", label: "Dumbbells", description: "Any pair, adjustable or fixed." },
  { key: "sandbag", label: "Sandbag", description: "Training sandbag or a duffel loaded with sand." },
  { key: "bucket", label: "Bucket", description: "5-gallon bucket you can fill with water or sand." },
  { key: "treadmill", label: "Treadmill", description: "For indoor running when weather or time is tight." },
  { key: "outdoorAccess", label: "Outdoor Access", description: "A safe place to run, including hills." },
];
