import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, FitnessLevel, StrengthMapRow } from "@/lib/supabase/database.types";
import type { WorkoutTemplate } from "@/data/tracks";
import { applyAxisGains } from "@/lib/scoring";
import { strengthMapFromRow } from "@/lib/hooks";

export async function logWorkoutCompletion(
  supabase: SupabaseClient<Database>,
  userId: string,
  level: FitnessLevel,
  template: WorkoutTemplate,
  strengthRow: StrengthMapRow | null | undefined
) {
  const { error: logError } = await supabase.from("workout_logs").insert({
    user_id: userId,
    workout_name: template.name,
    level,
  });
  if (logError) throw logError;

  const next = applyAxisGains(strengthMapFromRow(strengthRow), template.axisGains);
  const { error: mapError } = await supabase.from("strength_map").update(next).eq("user_id", userId);
  if (mapError) throw mapError;
}
