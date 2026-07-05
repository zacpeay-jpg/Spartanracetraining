import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { colors, levelInfo, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { useWorkoutLogStore } from "@/store/workoutLogStore";
import { useRunLogStore } from "@/store/runLogStore";
import { LEVEL_PROGRAMS, getTemplate } from "@/data/workouts";
import { isTemplateDoneOn } from "@/lib/dayStatus";
import { todayISODate } from "@/lib/date";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function TrainIndex() {
  const router = useRouter();
  const level = useProfileStore((s) => s.profile.level);
  const logs = useWorkoutLogStore((s) => s.logs);
  const runs = useRunLogStore((s) => s.runs);
  const program = LEVEL_PROGRAMS[level];
  const info = levelInfo[level];
  const today = new Date();
  const todayISO = todayISODate();

  const todaySchedule = program.schedule.find((s) => s.weekday === today.getDay());
  const todayTemplate = todaySchedule?.templateId ? getTemplate(level, todaySchedule.templateId) : null;
  const todayDone = todayTemplate ? isTemplateDoneOn(todayISO, todayTemplate, logs, runs) : false;

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        LEVEL {level} · {info.name.toUpperCase()}
      </AppText>
      <AppText variant="h1" style={{ marginTop: 2 }}>
        Train
      </AppText>
      <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.xs }}>
        {program.description}
      </AppText>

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
          <AppText variant="h2" style={{ marginTop: 4 }}>
            Rest Day
          </AppText>
        )}
      </Card>

      <SectionHeader title="THIS WEEK" />
      <View style={styles.weekList}>
        {program.schedule.map((day) => {
          const template = day.templateId ? getTemplate(level, day.templateId) : null;
          const isToday = day.weekday === today.getDay();
          const done = template ? isTemplateDoneOn(todayISO, template, logs, runs) && isToday : false;
          return (
            <Pressable
              key={day.weekday}
              disabled={!template}
              onPress={() => template && router.push(`/train/player/${template.id}`)}
            >
              <View style={[styles.dayRow, isToday && styles.dayRowActive]}>
                <AppText variant="bodySmall" color={isToday ? colors.accent : colors.textFaint} style={styles.dayLabel}>
                  {WEEKDAY_LABELS[day.weekday]}
                </AppText>
                <AppText variant="body" color={template ? colors.text : colors.textFaint} style={{ flex: 1 }}>
                  {template ? template.title : "Rest"}
                </AppText>
                {done ? <AppText color={colors.success}>✓</AppText> : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <SectionHeader title="MORE" />
      <View style={{ gap: spacing.sm }}>
        <Button label="Exercise Library" variant="secondary" onPress={() => router.push("/train/library")} />
        <Button label="Retake Placement Test" variant="secondary" onPress={() => router.push("/settings")} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  todayCard: { marginTop: spacing.md },
  weekList: { gap: spacing.xxs, marginBottom: spacing.md },
  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: 10,
  },
  dayRowActive: { backgroundColor: colors.accentFaint },
  dayLabel: { width: 36 },
});
