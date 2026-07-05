import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { RadarChart } from "@/components/RadarChart";
import { colors, levelInfo, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { useWorkoutLogStore } from "@/store/workoutLogStore";
import { useRunLogStore } from "@/store/runLogStore";
import { useExamStore } from "@/store/examStore";
import { LEVEL_PROGRAMS, getTemplate } from "@/data/workouts";
import { isTemplateDoneOn } from "@/lib/dayStatus";
import { computeStreak, computeWeekDots } from "@/lib/streak";
import { daysBetween, todayISODate } from "@/lib/date";
import { STRENGTH_AXES } from "@/types";
import { AXIS_LABELS, computeStrengthMap } from "@/lib/scoring";

const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];

export default function Home() {
  const router = useRouter();
  const profile = useProfileStore((s) => s.profile);
  const workoutLogs = useWorkoutLogStore((s) => s.logs);
  const runLogs = useRunLogStore((s) => s.runs);
  const exams = useExamStore((s) => s.exams);

  const today = new Date();
  const todayISO = todayISODate();
  const program = LEVEL_PROGRAMS[profile.level];
  const info = levelInfo[profile.level];

  const todaySchedule = program.schedule.find((s) => s.weekday === today.getDay());
  const todayTemplate = todaySchedule?.templateId ? getTemplate(profile.level, todaySchedule.templateId) : null;
  const todayDone = todayTemplate ? isTemplateDoneOn(todayISO, todayTemplate, workoutLogs, runLogs) : false;

  const streak = useMemo(
    () => computeStreak(profile.level, workoutLogs, runLogs, today),
    [profile.level, workoutLogs, runLogs]
  );
  const weekDots = useMemo(
    () => computeWeekDots(profile.level, workoutLogs, runLogs, today),
    [profile.level, workoutLogs, runLogs]
  );

  const daysToRace = daysBetween(todayISO, profile.raceDateISO);

  const latestExam = exams.length > 0 ? exams[exams.length - 1] : null;
  const scores = useMemo(
    () => computeStrengthMap(latestExam, workoutLogs, runLogs, today),
    [latestExam, workoutLogs, runLogs]
  );
  const chartData = STRENGTH_AXES.map((axis) => ({ key: axis, label: AXIS_LABELS[axis], value: scores[axis] }));

  return (
    <Screen>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="label" color={colors.accent}>
            {profile.name ? `WELCOME BACK, ${profile.name.toUpperCase()}` : "SPARTAN TRAINER"}
          </AppText>
          <AppText variant="h1" style={{ marginTop: 2 }}>
            Level {profile.level} · {info.name}
          </AppText>
        </View>
        <Pressable onPress={() => router.push("/settings")} hitSlop={12}>
          <AppText variant="h2" color={colors.textFaint}>
            ⚙
          </AppText>
        </Pressable>
      </View>

      <Card style={styles.todayCard}>
        <AppText variant="label" color={colors.textDim}>
          TODAY
        </AppText>
        {todayTemplate ? (
          <>
            <AppText variant="h2" style={{ marginTop: 4 }}>
              {todayTemplate.title}
            </AppText>
            {todayDone ? (
              <AppText variant="bodySmall" color={colors.success} style={{ marginTop: 4 }}>
                Completed today ✓
              </AppText>
            ) : (
              <Button
                label="Start Workout"
                onPress={() => router.push(`/train/player/${todayTemplate.id}`)}
                style={{ marginTop: spacing.sm }}
              />
            )}
          </>
        ) : (
          <>
            <AppText variant="h2" style={{ marginTop: 4 }}>
              Rest Day
            </AppText>
            <AppText variant="bodySmall" color={colors.textFaint} style={{ marginTop: 4 }}>
              Recover well. Maybe a light walk or mobility work.
            </AppText>
          </>
        )}
      </Card>

      <View style={styles.statRow}>
        <StatTile label="Days to Race" value={String(Math.max(0, daysToRace))} accent />
        <StatTile label="Streak" value={`${streak}🔥`} />
      </View>

      <Card style={styles.weekCard}>
        <AppText variant="label" color={colors.textDim} style={{ marginBottom: spacing.sm }}>
          THIS WEEK
        </AppText>
        <View style={styles.dotsRow}>
          {weekDots.map((dot, i) => (
            <View key={i} style={styles.dotCol}>
              <AppText variant="caption" color={colors.textFaint}>
                {WEEKDAY_INITIALS[dot.weekday]}
              </AppText>
              <View
                style={[
                  styles.dot,
                  dot.status === "done" && styles.dotDone,
                  dot.status === "rest" && styles.dotRest,
                  dot.status === "missed" && styles.dotMissed,
                  dot.status === "today-pending" && styles.dotToday,
                  dot.status === "upcoming" && styles.dotUpcoming,
                ]}
              />
            </View>
          ))}
        </View>
      </Card>

      <Pressable onPress={() => router.push("/progress")}>
        <Card style={styles.mapCard}>
          <AppText variant="label" color={colors.textDim} style={{ marginBottom: spacing.xs }}>
            STRENGTH MAP
          </AppText>
          <View style={{ alignItems: "center" }}>
            <RadarChart data={chartData} size={160} />
          </View>
        </Card>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "flex-start" },
  todayCard: { marginTop: spacing.md },
  statRow: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.sm },
  weekCard: { marginTop: spacing.sm },
  dotsRow: { flexDirection: "row", justifyContent: "space-between" },
  dotCol: { alignItems: "center", gap: 6 },
  dot: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.bgCardAlt },
  dotDone: { backgroundColor: colors.success },
  dotRest: { backgroundColor: colors.iron },
  dotMissed: { backgroundColor: colors.danger, opacity: 0.6 },
  dotToday: { borderWidth: 2, borderColor: colors.accent },
  dotUpcoming: { borderWidth: 1, borderColor: colors.border },
  mapCard: { marginTop: spacing.sm, alignItems: "center" },
});
