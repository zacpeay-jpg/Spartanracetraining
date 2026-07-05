import React, { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { TimerDisplay } from "@/components/ui/TimerDisplay";
import { colors, spacing } from "@/theme";
import { useStopwatch } from "@/lib/useStopwatch";
import { useRunLogStore } from "@/store/runLogStore";
import { haversineMeters } from "@/lib/geo";
import { formatMiles, paceSecPerMile, metersToMiles } from "@/lib/units";
import { formatTimer } from "@/components/ui/TimerDisplay";
import { isNewPR } from "@/lib/runStats";
import { haptics } from "@/lib/haptics";
import type { RunLog } from "@/types";

type PermState = "checking" | "granted" | "denied";

export default function ActiveRun() {
  const router = useRouter();
  const addRun = useRunLogStore((s) => s.addRun);
  const runs = useRunLogStore((s) => s.runs);
  const stopwatch = useStopwatch();

  const [permState, setPermState] = useState<PermState>("checking");
  const [distanceM, setDistanceM] = useState(0);
  const [finished, setFinished] = useState<RunLog | null>(null);
  const [prBadges, setPrBadges] = useState<string[]>([]);

  const routeRef = useRef<{ lat: number; lng: number; ts: number }[]>([]);
  const lastPointRef = useRef<{ lat: number; lng: number } | null>(null);
  const watchRef = useRef<Location.LocationSubscription | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        setPermState("granted");
        watchRef.current = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.BestForNavigation, timeInterval: 1000, distanceInterval: 3 },
          (loc) => {
            const { latitude, longitude } = loc.coords;
            if (lastPointRef.current) {
              const d = haversineMeters(lastPointRef.current.lat, lastPointRef.current.lng, latitude, longitude);
              if (d > 0.5) {
                setDistanceM((prev) => prev + d);
              }
            }
            lastPointRef.current = { lat: latitude, lng: longitude };
            routeRef.current.push({ lat: latitude, lng: longitude, ts: Date.now() });
          }
        );
        stopwatch.start();
        haptics.start();
      } else {
        setPermState("denied");
      }
    })();

    return () => {
      watchRef.current?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const togglePause = () => {
    if (stopwatch.running) {
      stopwatch.stop();
      haptics.stop();
    } else {
      stopwatch.start();
      haptics.start();
    }
  };

  const finish = () => {
    stopwatch.stop();
    watchRef.current?.remove();
    const run = addRun({
      distanceM: Math.round(distanceM),
      durationSec: Math.round(stopwatch.elapsedSec),
      source: "gps",
      route: routeRef.current,
    });
    const badges = isNewPR(runs, run);
    setPrBadges(badges);
    setFinished(run);
    haptics.success();
  };

  if (permState === "denied") {
    return (
      <Screen>
        <AppText variant="h2">Location Permission Needed</AppText>
        <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.sm }}>
          Enable location access in Settings to track runs by GPS, or log this run manually instead.
        </AppText>
        <Button
          label="Log Manually Instead"
          onPress={() => router.replace("/run/manual")}
          style={{ marginTop: spacing.lg }}
        />
        <Button label="Cancel" variant="secondary" onPress={() => router.back()} style={{ marginTop: spacing.sm }} />
      </Screen>
    );
  }

  if (finished) {
    const pace = paceSecPerMile(finished.distanceM, finished.durationSec);
    return (
      <View style={styles.doneWrap}>
        <AppText variant="label" color={colors.accent}>
          RUN SAVED
        </AppText>
        <AppText variant="hero" style={{ marginTop: spacing.sm }}>
          {formatMiles(finished.distanceM)}
        </AppText>
        <AppText variant="body" color={colors.textDim}>
          {formatTimer(finished.durationSec)} · {formatTimer(pace)} /mi
        </AppText>
        {prBadges.length > 0 ? (
          <View style={styles.badgeRow}>
            {prBadges.map((b) => (
              <View key={b} style={styles.badge}>
                <AppText variant="bodySmall" color={colors.white}>
                  🏆 {b}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}
        <Button label="Done" onPress={() => router.replace("/run")} style={{ marginTop: spacing.xl, minWidth: 220 }} />
      </View>
    );
  }

  const miles = metersToMiles(distanceM);
  const livePace = stopwatch.elapsedSec > 30 ? paceSecPerMile(distanceM, stopwatch.elapsedSec) : Infinity;

  return (
    <View style={styles.wrap}>
      <View style={styles.center}>
        <AppText variant="label" color={colors.textFaint}>
          {permState === "checking" ? "ACQUIRING GPS…" : "DISTANCE"}
        </AppText>
        <AppText variant="hero" color={colors.accent}>
          {miles.toFixed(2)}
          <AppText variant="h2" color={colors.textDim}>
            {" "}
            mi
          </AppText>
        </AppText>
        <TimerDisplay totalSeconds={stopwatch.elapsedSec} />
        <AppText variant="body" color={colors.textDim}>
          Pace: {isFinite(livePace) ? `${formatTimer(livePace)} /mi` : "--:--"}
        </AppText>
      </View>

      <View style={styles.controls}>
        <Button
          label={stopwatch.running ? "Pause" : "Resume"}
          variant="secondary"
          onPress={togglePause}
          style={{ flex: 1 }}
        />
        <Button label="Finish" onPress={finish} variant="danger" style={{ flex: 1 }} />
      </View>
      <Pressable onPress={() => router.back()} style={styles.cancel}>
        <AppText variant="bodySmall" color={colors.textFaint}>
          Cancel Run
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, justifyContent: "space-between", padding: spacing.lg, paddingTop: spacing.xxl },
  center: { alignItems: "center", gap: spacing.sm, flex: 1, justifyContent: "center" },
  controls: { flexDirection: "row", gap: spacing.sm },
  cancel: { alignItems: "center", paddingTop: spacing.md },
  doneWrap: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center", padding: spacing.lg },
  badgeRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs, marginTop: spacing.md, justifyContent: "center" },
  badge: { backgroundColor: colors.accent, borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 },
});
