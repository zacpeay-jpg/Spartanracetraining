import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { colors, levelInfo, spacing } from "@/theme";
import { useExamSessionStore } from "@/store/examSessionStore";
import { useExamStore } from "@/store/examStore";
import { useProfileStore } from "@/store/profileStore";
import { getExamTest } from "@/data/examConfig";

export default function ExamResults() {
  const router = useRouter();
  const context = useExamSessionStore((s) => s.context);
  const results = useExamSessionStore((s) => s.results);
  const placement = useExamSessionStore((s) => s.placement);
  const reset = useExamSessionStore((s) => s.reset);

  const addExam = useExamStore((s) => s.addExam);
  const profile = useProfileStore((s) => s.profile);
  const setLevel = useProfileStore((s) => s.setLevel);
  const setGoalForLevel = useProfileStore((s) => s.setGoalForLevel);
  const completeOnboarding = useProfileStore((s) => s.completeOnboarding);

  useEffect(() => {
    if (!placement) return;
    addExam({
      results,
      placedLevel: placement.level,
      isRetest: context === "retest",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placement]);

  if (!placement) return null;

  const info = levelInfo[placement.level];
  const movingUp = context === "retest" && placement.level > profile.level;
  const movingDown = context === "retest" && placement.level < profile.level;

  const applyLevel = () => {
    setLevel(placement.level);
    setGoalForLevel(placement.level);
    if (context === "onboarding") {
      completeOnboarding();
    }
    reset();
    router.replace(context === "onboarding" ? "/" : "/(tabs)/progress");
  };

  const keepCurrent = () => {
    reset();
    router.replace("/(tabs)/progress");
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        RESULTS
      </AppText>
      <View style={[styles.badge, { backgroundColor: info.color }]}>
        <AppText variant="hero" color={colors.white}>
          {placement.level}
        </AppText>
      </View>
      <AppText variant="h1" style={styles.levelName}>
        {info.name}
      </AppText>
      <AppText variant="body" color={colors.textDim} style={styles.blurb}>
        {info.blurb}
      </AppText>

      {placement.cappedAtLevel3 ? (
        <Card style={styles.notice}>
          <AppText variant="bodySmall" color={colors.warning}>
            {placement.naCount} tests were marked N/A, so placement is capped at Level 3 to keep
            things fair. Complete more tests next time for a sharper placement.
          </AppText>
        </Card>
      ) : null}

      {movingUp ? (
        <Card style={styles.notice}>
          <AppText variant="bodySmall" color={colors.success}>
            That's an upgrade from your current level — nice work.
          </AppText>
        </Card>
      ) : null}
      {movingDown ? (
        <Card style={styles.notice}>
          <AppText variant="bodySmall" color={colors.textDim}>
            This is lower than your current level. You can keep your current level or apply this
            placement.
          </AppText>
        </Card>
      ) : null}

      <AppText variant="label" color={colors.textDim} style={styles.breakdownLabel}>
        BREAKDOWN
      </AppText>
      <View style={styles.breakdown}>
        {results.map((r) => {
          const def = getExamTest(r.testId);
          const bracketLabel =
            r.na || r.bracketIndex === null ? "N/A" : def.brackets[r.bracketIndex].label;
          return (
            <View key={r.testId} style={styles.breakdownRow}>
              <AppText variant="body" style={{ flex: 1 }}>
                {def.title}
              </AppText>
              <AppText variant="bodySmall" color={r.na ? colors.textFaint : colors.text}>
                {bracketLabel}
              </AppText>
            </View>
          );
        })}
      </View>

      <View style={styles.actions}>
        <Button label={context === "onboarding" ? "Continue" : "Apply This Level"} onPress={applyLevel} />
        {context === "retest" ? (
          <Button label="Keep Current Level" variant="secondary" onPress={keepCurrent} />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: spacing.md,
  },
  levelName: { textAlign: "center", marginTop: spacing.sm },
  blurb: { textAlign: "center", marginTop: spacing.xxs, marginBottom: spacing.md },
  notice: { marginBottom: spacing.sm },
  breakdownLabel: { marginTop: spacing.md },
  breakdown: { marginBottom: spacing.lg },
  breakdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderFaint,
  },
  actions: { gap: spacing.sm },
});
