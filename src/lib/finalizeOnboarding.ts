import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, FitnessLevel } from "@/lib/supabase/database.types";
import type { OnboardingDraft } from "@/lib/onboardingDraft";
import type { StrengthMap } from "@/types";
import { todayISODate } from "@/lib/date";

export async function createProfileAndSeed(
  supabase: SupabaseClient<Database>,
  userId: string,
  draft: OnboardingDraft,
  level: FitnessLevel,
  examSeed: StrengthMap | null
) {
  const today = todayISODate();

  const { error: profileError } = await supabase.from("profiles").insert({
    id: userId,
    name: draft.name,
    age: draft.age,
    sex: draft.sex,
    height_in: draft.heightIn,
    weight_lb: draft.weightLb,
    goal: draft.goal,
    level,
    race_date: draft.raceDate,
    equipment: draft.equipment,
    start_date: today,
    exam_done: examSeed !== null,
  });
  if (profileError) throw profileError;

  const seed = examSeed ?? { endurance: 20, speed: 20, strength: 20, grip: 15, power: 20, carry: 20 };
  const { error: mapError } = await supabase.from("strength_map").insert({
    user_id: userId,
    ...seed,
  });
  if (mapError) throw mapError;
}
