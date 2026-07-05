import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Counter } from "@/components/ui/Counter";
import { TimerDisplay } from "@/components/ui/TimerDisplay";
import { colors, spacing } from "@/theme";
import type { WorkoutTemplate } from "@/data/workouts/types";
import type { FitnessLevel, LoggedSetEntry, WorkoutLogExercise } from "@/types";
import { resolveExerciseForEquipment } from "@/data/exercises";
import { useProfileStore } from "@/store/profileStore";
import { useWorkoutLogStore } from "@/store/workoutLogStore";
import { useStopwatch, useCountdown } from "@/lib/useStopwatch";
import { haptics } from "@/lib/haptics";

interface WorkoutPlayerProps {
  template: WorkoutTemplate;
  level: FitnessLevel;
}

export function WorkoutPlayer({ template, level }: WorkoutPlayerProps) {
  const router = useRouter();
  const equipment = useProfileStore((s) => s.profile.equipment);
  const addLog = useWorkoutLogStore((s) => s.addLog);
  const sessionStopwatch = useStopwatch();

  const resolvedExercises = useMemo(
    () => template.exercises.map((rx) => ({ rx, def: resolveExerciseForEquipment(rx.exerciseId, equipment) })),
    [template.exercises, equipment]
  );

  const [exIndex, setExIndex] = useState(0);
  const [setIndex, setSetIndex] = useState(0);
  const [resting, setResting] = useState(false);
  const [logs, setLogs] = useState<WorkoutLogExercise[]>(
    resolvedExercises.map(({ rx, def }) => ({ exerciseId: def.id, sets: [] as LoggedSetEntry[] }))
  );
  const [done, setDone] = useState(template.exercises.length === 0);

  React.useEffect(() => {
    if (sessionStopwatch.elapsedSec === 0 && !sessionStopwatch.running) {
      sessionStopwatch.start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const restDuration = resolvedExercises[exIndex]?.rx.restSec ?? 30;
  const countdown = useCountdown(restDuration, () => advanceAfterRest());

  const finishWorkout = (durationSecOverride?: number) => {
    sessionStopwatch.stop();
    addLog({
      templateId: template.id,
      level,
      durationSec: Math.round(durationSecOverride ?? sessionStopwatch.elapsedSec),
      exercises: logs,
      completed: true,
    });
    haptics.success();
    setDone(true);
  };

  const advanceAfterRest = () => {
    setResting(false);
    const current = resolvedExercises[exIndex];
    if (setIndex + 1 < current.rx.sets) {
      setSetIndex(setIndex + 1);
    } else if (exIndex + 1 < resolvedExercises.length) {
      setExIndex(exIndex + 1);
      setSetIndex(0);
    } else {
      finishWorkout();
    }
  };

  const completeSet = (entry: LoggedSetEntry) => {
    setLogs((prev) => {
      const next = [...prev];
      next[exIndex] = { ...next[exIndex], sets: [...next[exIndex].sets, entry] };
      return next;
    });
    haptics.success();

    const current = resolvedExercises[exIndex];
    const isLastSet = setIndex + 1 >= current.rx.sets;
    const isLastExercise = exIndex + 1 >= resolvedExercises.length;

    if (isLastSet && isLastExercise) {
      finishWorkout();
      return;
    }
    setResting(true);
    countdown.reset();
    countdown.start();
  };

  if (done) {
    return (
      <View style={styles.doneWrap}>
        <AppText variant="hero" color={colors.accent}>
          Done
        </AppText>
        <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.sm, textAlign: "center" }}>
          {template.title} logged. Great work.
        </AppText>
        {template.run ? (
          <Card style={{ marginTop: spacing.lg }}>
            <AppText variant="bodySmall" color={colors.textDim}>
              This session included a run: {template.run.notes}
            </AppText>
            <Button
              label="Track it in the Run tab"
              variant="secondary"
              onPress={() => router.push("/run")}
              style={{ marginTop: spacing.sm }}
            />
          </Card>
        ) : null}
        <Button label="Back to Train" onPress={() => router.back()} style={{ marginTop: spacing.lg, minWidth: 220 }} />
      </View>
    );
  }

  const { rx, def } = resolvedExercises[exIndex];
  const substituted = def.id !== rx.exerciseId;

  if (resting) {
    return (
      <View style={styles.doneWrap}>
        <AppText variant="label" color={colors.textDim}>
          REST
        </AppText>
        <TimerDisplay totalSeconds={countdown.remainingSec} color={colors.accent} />
        <Button
          label="Skip Rest"
          variant="secondary"
          onPress={() => {
            countdown.reset();
            advanceAfterRest();
          }}
          style={{ marginTop: spacing.lg, minWidth: 200 }}
        />
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <View>
        <AppText variant="label" color={colors.textFaint}>
          EXERCISE {exIndex + 1} OF {resolvedExercises.length} · SET {setIndex + 1} OF {rx.sets}
        </AppText>
        <AppText variant="h1" style={{ marginTop: spacing.xxs }}>
          {def.name}
        </AppText>
        {substituted ? (
          <AppText variant="caption" color={colors.warning}>
            Substituted (no equipment for original exercise)
          </AppText>
        ) : null}
        <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.xs }}>
          {def.description}
        </AppText>
        {rx.notes ? (
          <AppText variant="bodySmall" color={colors.textFaint} style={{ marginTop: spacing.xxs }}>
            {rx.notes}
          </AppText>
        ) : null}
      </View>

      <View style={styles.center}>
        {def.primaryMetric === "durationSec" ? (
          <HoldSetInput targetSec={rx.durationSec} onComplete={(sec) => completeSet({ durationSec: sec, completed: true })} />
        ) : (
          <RepsSetInput targetReps={rx.reps ?? 10} onComplete={(reps) => completeSet({ reps, completed: true })} />
        )}
      </View>

      <Pressable onPress={() => finishWorkout()} style={styles.endEarly}>
        <AppText variant="bodySmall" color={colors.textFaint}>
          End Workout Early
        </AppText>
      </Pressable>
    </View>
  );
}

function RepsSetInput({ targetReps, onComplete }: { targetReps: number; onComplete: (reps: number) => void }) {
  const [reps, setReps] = useState(targetReps);
  return (
    <>
      <AppText variant="caption" color={colors.textFaint}>
        Target: {targetReps} reps
      </AppText>
      <Counter value={reps} onChange={setReps} />
      <Button label="Complete Set" onPress={() => onComplete(reps)} style={{ marginTop: spacing.md, minWidth: 200 }} />
    </>
  );
}

function HoldSetInput({ targetSec, onComplete }: { targetSec?: number; onComplete: (sec: number) => void }) {
  const stopwatch = useStopwatch();
  return (
    <>
      {targetSec ? (
        <AppText variant="caption" color={colors.textFaint}>
          Target: {targetSec}s
        </AppText>
      ) : null}
      <TimerDisplay totalSeconds={stopwatch.elapsedSec} showTenths color={colors.accent} />
      <Button
        label={stopwatch.running ? "Stop" : "Start"}
        variant={stopwatch.running ? "danger" : "primary"}
        onPress={() => {
          if (stopwatch.running) {
            stopwatch.stop();
            haptics.stop();
          } else {
            stopwatch.start();
            haptics.start();
          }
        }}
        style={{ marginTop: spacing.md, minWidth: 200 }}
      />
      {!stopwatch.running && stopwatch.elapsedSec > 0 ? (
        <Button
          label="Complete Set"
          variant="secondary"
          onPress={() => onComplete(stopwatch.elapsedSec)}
          style={{ marginTop: spacing.sm, minWidth: 200 }}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: "space-between", paddingVertical: spacing.md },
  center: { alignItems: "center", gap: spacing.sm },
  doneWrap: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.lg },
  endEarly: { alignItems: "center", paddingVertical: spacing.sm },
});
