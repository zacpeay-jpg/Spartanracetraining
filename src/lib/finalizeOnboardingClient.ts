import { createClient } from "@/lib/supabase/client";
import { createProfileAndSeed } from "@/lib/finalizeOnboarding";
import { loadDraft, clearDraft } from "@/lib/onboardingDraft";
import type { FitnessLevel } from "@/lib/supabase/database.types";
import type { StrengthMap } from "@/types";

export async function finalizeOnboardingManual(level: FitnessLevel) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in.");

  const draft = loadDraft();
  await createProfileAndSeed(supabase, user.id, draft, level, null);
  clearDraft();
}

export async function finalizeOnboardingFromExam(level: FitnessLevel, seed: StrengthMap) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not signed in.");

  const draft = loadDraft();
  await createProfileAndSeed(supabase, user.id, draft, level, seed);
  clearDraft();
}
