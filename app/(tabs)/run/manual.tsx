import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { colors, spacing } from "@/theme";
import { useRunLogStore } from "@/store/runLogStore";
import { milesToMeters } from "@/lib/units";

export default function ManualRun() {
  const router = useRouter();
  const addRun = useRunLogStore((s) => s.addRun);

  const [miles, setMiles] = useState("");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("0");

  const distanceM = Math.round(milesToMeters(Number(miles) || 0));
  const durationSec =
    (Number(hours) || 0) * 3600 + (Number(minutes) || 0) * 60 + (Number(seconds) || 0);
  const canSave = distanceM > 0 && durationSec > 0;

  const save = () => {
    addRun({ distanceM, durationSec, source: "manual" });
    router.replace("/run");
  };

  return (
    <Screen>
      <AppText variant="h1">Log a Run</AppText>
      <AppText variant="body" color={colors.textDim} style={{ marginTop: spacing.xs, marginBottom: spacing.md }}>
        Enter distance and time — this still counts toward PRs and your Strength Map.
      </AppText>

      <TextField label="Distance" value={miles} onChangeText={setMiles} keyboardType="decimal-pad" suffix="mi" />

      <AppText variant="label" color={colors.textDim} style={{ marginBottom: spacing.xxs }}>
        TIME
      </AppText>
      <View style={styles.timeRow}>
        <View style={{ flex: 1 }}>
          <TextField label="Hours" value={hours} onChangeText={setHours} keyboardType="number-pad" />
        </View>
        <View style={{ flex: 1 }}>
          <TextField label="Minutes" value={minutes} onChangeText={setMinutes} keyboardType="number-pad" />
        </View>
        <View style={{ flex: 1 }}>
          <TextField label="Seconds" value={seconds} onChangeText={setSeconds} keyboardType="number-pad" />
        </View>
      </View>

      <Button label="Save Run" onPress={save} disabled={!canSave} style={{ marginTop: spacing.md }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  timeRow: { flexDirection: "row", gap: spacing.sm },
});
