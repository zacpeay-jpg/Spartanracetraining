import React, { useMemo, useState } from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RadarChart } from "@/components/RadarChart";
import { colors, spacing } from "@/theme";
import { STRENGTH_AXES } from "@/types";
import type { StrengthAxis } from "@/types";
import { AXIS_DESCRIPTIONS, AXIS_LABELS, AXIS_TOP_EXERCISE, computeStrengthMap } from "@/lib/scoring";
import { useExamStore } from "@/store/examStore";
import { useWorkoutLogStore } from "@/store/workoutLogStore";
import { useRunLogStore } from "@/store/runLogStore";
import { getExercise } from "@/data/exercises";
import { formatDate } from "@/lib/date";
import { useExamSessionStore } from "@/store/examSessionStore";

export default function ProgressTab() {
  const router = useRouter();
  const exams = useExamStore((s) => s.exams);
  const workoutLogs = useWorkoutLogStore((s) => s.logs);
  const runLogs = useRunLogStore((s) => s.runs);
  const startSession = useExamSessionStore((s) => s.startSession);
  const [activeAxis, setActiveAxis] = useState<StrengthAxis | null>(null);

  const latestExam = exams.length > 0 ? exams[exams.length - 1] : null;

  const currentScores = useMemo(
    () => computeStrengthMap(latestExam, workoutLogs, runLogs, new Date()),
    [latestExam, workoutLogs, runLogs]
  );

  const ghostScores = useMemo(() => {
    const asOf = new Date();
    asOf.setDate(asOf.getDate() - 30);
    const examAsOf = [...exams].reverse().find((e) => new Date(e.dateISO) <= asOf) ?? null;
    return computeStrengthMap(examAsOf, workoutLogs, runLogs, asOf);
  }, [exams, workoutLogs, runLogs]);

  const hasHistory = exams.length > 0 || workoutLogs.length > 0 || runLogs.length > 0;

  const chartData = STRENGTH_AXES.map((axis) => ({
    key: axis,
    label: AXIS_LABELS[axis],
    value: currentScores[axis],
    ghostValue: hasHistory ? ghostScores[axis] : undefined,
  }));

  const retest = () => {
    startSession("retest");
    router.push("/exam");
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        PROGRESS
      </AppText>
      <AppText variant="h1" style={{ marginTop: 2 }}>
        Strength Map
      </AppText>
      <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.xs }}>
        Tap an axis for what feeds it. Faint outline = Spartan-ready. Ghost = you, 30 days ago.
      </AppText>

      <View style={styles.chartWrap}>
        <RadarChart data={chartData} onAxisPress={setActiveAxis} />
      </View>

      <View style={styles.grid}>
        {STRENGTH_AXES.map((axis) => (
          <Pressable key={axis} onPress={() => setActiveAxis(axis)} style={styles.gridItem}>
            <Card>
              <AppText variant="label" color={colors.textDim}>
                {AXIS_LABELS[axis].toUpperCase()}
              </AppText>
              <AppText variant="h2" color={colors.accent}>
                {currentScores[axis]}
              </AppText>
            </Card>
          </Pressable>
        ))}
      </View>

      <Button label="Retake Placement Test" variant="secondary" onPress={retest} style={{ marginTop: spacing.md }} />

      {exams.length > 0 ? (
        <>
          <AppText variant="label" color={colors.textDim} style={styles.historyLabel}>
            EXAM HISTORY
          </AppText>
          <View style={{ gap: spacing.xxs }}>
            {[...exams].reverse().map((exam) => (
              <Card key={exam.id} style={styles.examRow}>
                <AppText variant="body">{formatDate(exam.dateISO)}</AppText>
                <AppText variant="body" color={colors.accent}>
                  Level {exam.placedLevel}
                </AppText>
              </Card>
            ))}
          </View>
        </>
      ) : null}

      <Modal
        visible={activeAxis !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveAxis(null)}
      >
        <Pressable style={styles.overlay} onPress={() => setActiveAxis(null)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            {activeAxis ? (
              <>
                <AppText variant="h2">{AXIS_LABELS[activeAxis]}</AppText>
                <AppText variant="h1" color={colors.accent} style={{ marginTop: 4 }}>
                  {currentScores[activeAxis]}
                </AppText>
                <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.sm }}>
                  {AXIS_DESCRIPTIONS[activeAxis]}
                </AppText>
                <AppText variant="label" color={colors.textDim} style={{ marginTop: spacing.md }}>
                  TOP WORKOUT TO IMPROVE
                </AppText>
                <AppText variant="h3" style={{ marginTop: 4 }}>
                  {getExercise(AXIS_TOP_EXERCISE[activeAxis]).name}
                </AppText>
                <AppText variant="bodySmall" color={colors.textFaint} style={{ marginTop: 4 }}>
                  {getExercise(AXIS_TOP_EXERCISE[activeAxis]).description}
                </AppText>
                <Button label="Close" variant="secondary" onPress={() => setActiveAxis(null)} style={{ marginTop: spacing.lg }} />
              </>
            ) : null}
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chartWrap: { alignItems: "center", marginVertical: spacing.md },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  gridItem: { width: "31%" },
  historyLabel: { marginTop: spacing.lg, marginBottom: spacing.xs },
  examRow: { flexDirection: "row", justifyContent: "space-between" },
  overlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: "flex-end" },
  sheet: {
    backgroundColor: colors.bgElevated,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
});
