import React, { useMemo } from "react";
import { Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { WorkoutPlayer } from "@/components/WorkoutPlayer";
import { colors, spacing } from "@/theme";
import { findTemplateById } from "@/data/workouts";
import { useProfileStore } from "@/store/profileStore";
import { useWorkoutLogStore } from "@/store/workoutLogStore";
import { effectiveTemplate, weeksActiveAtLevel } from "@/lib/progression";

export default function WorkoutPlayerScreen() {
  const { templateId } = useLocalSearchParams<{ templateId: string }>();
  const router = useRouter();
  const level = useProfileStore((s) => s.profile.level);
  const logs = useWorkoutLogStore((s) => s.logs);

  const template = useMemo(() => findTemplateById(templateId), [templateId]);
  const weeksActive = useMemo(() => weeksActiveAtLevel(logs, level), [logs, level]);
  const resolved = useMemo(
    () => (template ? effectiveTemplate(template, weeksActive) : null),
    [template, weeksActive]
  );

  if (!resolved) {
    return (
      <Screen>
        <AppText variant="body">Workout not found.</AppText>
      </Screen>
    );
  }

  return (
    <Screen scroll={false} contentStyle={{ paddingTop: spacing.sm }}>
      <Pressable onPress={() => router.back()} style={{ paddingBottom: spacing.sm }}>
        <AppText variant="body" color={colors.textFaint}>
          ✕ Close
        </AppText>
      </Pressable>
      <AppText variant="label" color={colors.accent}>
        {resolved.warmup ? `WARM-UP: ${resolved.warmup}` : ""}
      </AppText>
      <WorkoutPlayer template={resolved} level={level} />
    </Screen>
  );
}
