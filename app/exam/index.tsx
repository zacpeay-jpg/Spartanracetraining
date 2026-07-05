import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { TimerDisplay } from "@/components/ui/TimerDisplay";
import { colors, spacing } from "@/theme";
import { EXAM_TESTS } from "@/data/examConfig";
import { buildResult, placeFromResults } from "@/lib/placement";
import { useExamSessionStore } from "@/store/examSessionStore";
import { useProfileStore } from "@/store/profileStore";
import { useStopwatch, useCountdown } from "@/lib/useStopwatch";
import { haptics } from "@/lib/haptics";

export default function ExamIndex() {
  const router = useRouter();
  const equipment = useProfileStore((s) => s.profile.equipment);
  const results = useExamSessionStore((s) => s.results);
  const recordResult = useExamSessionStore((s) => s.recordResult);
  const setPlacement = useExamSessionStore((s) => s.setPlacement);
  const context = useExamSessionStore((s) => s.context);

  const [stepIndex, setStepIndex] = useState(-1); // -1 = intro screen
  const test = stepIndex >= 0 ? EXAM_TESTS[stepIndex] : null;

  const equipmentMissing = test?.equipmentRequired && equipment[test.equipmentRequired] === "na";

  const finishStep = (na: boolean, rawValue: number | null) => {
    if (!test) return;
    const result = buildResult(test.id, na, rawValue);
    recordResult(result);
    haptics.success();
    if (stepIndex + 1 < EXAM_TESTS.length) {
      setStepIndex(stepIndex + 1);
    } else {
      const allResults = [...results.filter((r) => r.testId !== test.id), result];
      const placement = placeFromResults(allResults);
      setPlacement(placement);
      router.replace("/exam/results");
    }
  };

  if (stepIndex === -1) {
    return (
      <Screen>
        <AppText variant="label" color={colors.accent}>
          ENTRANCE EXAM
        </AppText>
        <AppText variant="h1" style={styles.introTitle}>
          7 Tests. One Number.
        </AppText>
        <AppText variant="body" color={colors.textDim} style={styles.introSub}>
          Go one test at a time. If you don't have the equipment or can't attempt one, mark it N/A —
          your placement adjusts so it isn't unfairly penalized.
        </AppText>
        <View style={styles.testList}>
          {EXAM_TESTS.map((t, i) => (
            <View key={t.id} style={styles.testRow}>
              <AppText variant="body" color={colors.textFaint}>
                {i + 1}.
              </AppText>
              <AppText variant="body" style={{ flex: 1 }}>
                {t.title}
              </AppText>
            </View>
          ))}
        </View>
        <Button label="Begin" onPress={() => setStepIndex(0)} style={styles.cta} />
        {context === "onboarding" ? (
          <Pressable onPress={() => router.back()} style={styles.skip}>
            <AppText variant="body" color={colors.textFaint}>
              Back
            </AppText>
          </Pressable>
        ) : null}
      </Screen>
    );
  }

  if (!test) return null;

  return (
    <Screen scroll={false}>
      <View style={styles.stepHeader}>
        <AppText variant="label" color={colors.textFaint}>
          TEST {stepIndex + 1} OF {EXAM_TESTS.length}
        </AppText>
        <View style={styles.dots}>
          {EXAM_TESTS.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i < stepIndex && styles.dotDone,
                i === stepIndex && styles.dotActive,
              ]}
            />
          ))}
        </View>
      </View>

      <TestRunner
        key={test.id}
        testId={test.id}
        title={test.title}
        instructions={test.instructions}
        inputType={test.inputType}
        durationSec={test.durationSec}
        equipmentMissing={!!equipmentMissing}
        onSubmit={finishStep}
      />
    </Screen>
  );
}

interface TestRunnerProps {
  testId: string;
  title: string;
  instructions: string;
  inputType: "stopwatch_down" | "max_reps" | "timed_reps" | "max_hold";
  durationSec?: number;
  equipmentMissing: boolean;
  onSubmit: (na: boolean, rawValue: number | null) => void;
}

function TestRunner({ title, instructions, inputType, durationSec, equipmentMissing, onSubmit }: TestRunnerProps) {
  const [na, setNa] = useState(equipmentMissing);
  const [reps, setReps] = useState(0);
  const stopwatch = useStopwatch();
  const countdown = useCountdown(durationSec ?? 0);

  const naToggle = (
    <Pressable
      onPress={() => setNa((v) => !v)}
      style={[styles.naButton, na && styles.naButtonActive]}
    >
      <AppText variant="bodySmall" color={na ? colors.white : colors.textDim}>
        {na ? "Marked N/A ✓" : "Mark N/A"}
      </AppText>
    </Pressable>
  );

  return (
    <View style={styles.stepBody}>
      <View>
        <AppText variant="h1">{title}</AppText>
        <AppText variant="body" color={colors.textDim} style={styles.instructions}>
          {instructions}
        </AppText>
      </View>

      <View style={styles.center}>
        {na ? (
          <AppText variant="body" color={colors.textFaint} style={{ textAlign: "center" }}>
            This test is marked N/A and won't count toward your score.
          </AppText>
        ) : inputType === "stopwatch_down" || inputType === "max_hold" ? (
          <>
            <TimerDisplay totalSeconds={stopwatch.elapsedSec} showTenths color={colors.accent} />
            <Button
              label={stopwatch.running ? "Stop" : stopwatch.elapsedSec > 0 ? "Resume" : "Start"}
              onPress={() => {
                if (stopwatch.running) {
                  stopwatch.stop();
                  haptics.stop();
                } else {
                  stopwatch.start();
                  haptics.start();
                }
              }}
              variant={stopwatch.running ? "danger" : "primary"}
              style={styles.actionBtn}
            />
          </>
        ) : inputType === "timed_reps" ? (
          <>
            <TimerDisplay totalSeconds={countdown.remainingSec} color={colors.accent} />
            <Counter value={reps} onChange={setReps} />
            <Button
              label={countdown.running ? "Time Running…" : countdown.remainingSec <= 0 ? "Time's Up" : "Start Timer"}
              onPress={() => {
                haptics.start();
                countdown.start();
              }}
              disabled={countdown.running || countdown.remainingSec <= 0}
              style={styles.actionBtn}
            />
          </>
        ) : (
          <Counter value={reps} onChange={setReps} />
        )}
      </View>

      <View style={styles.footer}>
        {equipmentMissing ? naToggle : !na ? naToggle : naToggle}
        <Button
          label="Next"
          onPress={() => {
            if (na) {
              onSubmit(true, null);
              return;
            }
            if (inputType === "stopwatch_down" || inputType === "max_hold") {
              onSubmit(false, stopwatch.elapsedSec);
            } else {
              onSubmit(false, reps);
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  introTitle: { marginTop: spacing.xxs },
  introSub: { marginTop: spacing.xs, marginBottom: spacing.md },
  testList: { marginBottom: spacing.lg, gap: spacing.xs },
  testRow: { flexDirection: "row", gap: spacing.xs },
  cta: { marginTop: spacing.sm },
  skip: { alignItems: "center", marginTop: spacing.md },
  stepHeader: { paddingTop: spacing.sm, gap: spacing.xs },
  dots: { flexDirection: "row", gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.bgCardAlt },
  dotDone: { backgroundColor: colors.success },
  dotActive: { backgroundColor: colors.accent },
  stepBody: { flex: 1, justifyContent: "space-between", paddingVertical: spacing.md },
  instructions: { marginTop: spacing.xs },
  center: { alignItems: "center", gap: spacing.lg },
  actionBtn: { minWidth: 200 },
  footer: { gap: spacing.sm },
  naButton: {
    alignSelf: "center",
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  naButtonActive: { backgroundColor: colors.mud, borderColor: colors.mud },
});
