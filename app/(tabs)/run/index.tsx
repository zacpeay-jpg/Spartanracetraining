import React from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatTile } from "@/components/ui/StatTile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { colors, spacing } from "@/theme";
import { useRunLogStore } from "@/store/runLogStore";
import { computePersonalRecords } from "@/lib/runStats";
import { formatMiles, metersToMiles, paceSecPerMile } from "@/lib/units";
import { formatDate, formatDuration } from "@/lib/date";
import { formatTimer } from "@/components/ui/TimerDisplay";

export default function RunIndex() {
  const router = useRouter();
  const runs = useRunLogStore((s) => s.runs);
  const sorted = [...runs].sort((a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime());
  const prs = computePersonalRecords(runs);

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        RUN
      </AppText>
      <AppText variant="h1" style={{ marginTop: 2 }}>
        Hit the Trail
      </AppText>

      <Card style={styles.startCard}>
        <Button label="Start Run" onPress={() => router.push("/run/active")} style={{ minHeight: 68 }} />
        <Button
          label="Log a Run Manually"
          variant="secondary"
          onPress={() => router.push("/run/manual")}
          style={{ marginTop: spacing.sm }}
        />
      </Card>

      <SectionHeader title="PERSONAL RECORDS" />
      <View style={styles.prGrid}>
        <StatTile label="Fastest Mile" value={prs.fastestMile ? formatTimer(prs.fastestMile.seconds) : "--"} accent />
        <StatTile label="Fastest 5K" value={prs.fastest5k ? formatTimer(prs.fastest5k.seconds) : "--"} />
      </View>
      <View style={styles.prGrid}>
        <StatTile label="Fastest 10K" value={prs.fastest10k ? formatTimer(prs.fastest10k.seconds) : "--"} />
        <StatTile label="Longest Run" value={prs.longestRun ? formatMiles(prs.longestRun.meters, 1) : "--"} />
      </View>

      <SectionHeader title="HISTORY" />
      {sorted.length === 0 ? (
        <AppText variant="body" color={colors.textFaint}>
          No runs logged yet. Go get one.
        </AppText>
      ) : (
        <View style={{ gap: spacing.xs }}>
          {sorted.map((run) => {
            const pace = paceSecPerMile(run.distanceM, run.durationSec);
            return (
              <Card key={run.id} style={styles.runRow}>
                <View style={{ flex: 1 }}>
                  <AppText variant="h3">{formatMiles(run.distanceM)}</AppText>
                  <AppText variant="caption" color={colors.textFaint}>
                    {formatDate(run.dateISO)} · {run.source === "gps" ? "GPS" : "Manual"}
                  </AppText>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <AppText variant="body">{formatDuration(run.durationSec)}</AppText>
                  <AppText variant="caption" color={colors.textFaint}>
                    {formatTimer(pace)} /mi
                  </AppText>
                </View>
              </Card>
            );
          })}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  startCard: { marginTop: spacing.md, backgroundColor: colors.bgCardAlt },
  prGrid: { flexDirection: "row", gap: spacing.sm, marginBottom: spacing.sm },
  runRow: { flexDirection: "row", alignItems: "center" },
});
