import React, { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { colors, levelInfo, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { useExamSessionStore } from "@/store/examSessionStore";
import type { FitnessLevel } from "@/types";

export default function LevelChoice() {
  const router = useRouter();
  const setLevel = useProfileStore((s) => s.setLevel);
  const setGoalForLevel = useProfileStore((s) => s.setGoalForLevel);
  const completeOnboarding = useProfileStore((s) => s.completeOnboarding);
  const startSession = useExamSessionStore((s) => s.startSession);
  const [selected, setSelected] = useState<FitnessLevel | null>(null);

  const finishWithLevel = (level: FitnessLevel) => {
    setLevel(level);
    setGoalForLevel(level);
    completeOnboarding();
    router.replace("/");
  };

  const startExam = () => {
    startSession("onboarding");
    router.push("/exam");
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        STEP 3 OF 3
      </AppText>
      <AppText variant="h1" style={styles.title}>
        Find Your Level
      </AppText>
      <AppText variant="body" color={colors.textDim} style={styles.sub}>
        Take the Entrance Exam for an accurate placement, or pick a level yourself if you already
        know where you stand.
      </AppText>

      <Button label="Take the Entrance Exam" onPress={startExam} style={styles.examCta} />

      <AppText variant="label" color={colors.textFaint} style={styles.orLabel}>
        OR PICK MANUALLY
      </AppText>

      <View style={styles.list}>
        {([1, 2, 3, 4, 5] as FitnessLevel[]).map((level) => {
          const info = levelInfo[level];
          const active = selected === level;
          return (
            <Pressable key={level} onPress={() => setSelected(level)}>
              <Card
                variant={active ? "elevated" : "default"}
                style={[styles.levelCard, active && { borderColor: info.color }] as any}
              >
                <View style={styles.levelRow}>
                  <View style={[styles.levelBadge, { backgroundColor: info.color }]}>
                    <AppText variant="h3" color={colors.white}>
                      {level}
                    </AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="h3">{info.name}</AppText>
                    <AppText variant="caption" color={colors.textFaint}>
                      {info.blurb}
                    </AppText>
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <Button
        label="Confirm Level"
        variant="secondary"
        onPress={() => selected && finishWithLevel(selected)}
        disabled={!selected}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: spacing.xxs },
  sub: { marginTop: spacing.xs, marginBottom: spacing.lg },
  examCta: { marginBottom: spacing.lg },
  orLabel: { textAlign: "center", marginBottom: spacing.sm },
  list: { gap: spacing.sm, marginBottom: spacing.lg },
  levelCard: { borderWidth: 1.5 },
  levelRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  levelBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
