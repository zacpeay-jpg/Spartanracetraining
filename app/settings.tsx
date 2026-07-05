import React, { useState } from "react";
import { Alert, Platform, Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextField } from "@/components/ui/TextField";
import { ChoicePills } from "@/components/ui/ChoicePills";
import { EquipmentToggleRow } from "@/components/EquipmentToggleRow";
import { colors, levelInfo, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useExamSessionStore } from "@/store/examSessionStore";
import { EQUIPMENT_META } from "@/data/equipment";
import { exportAndShareData } from "@/lib/storage";
import { formatDate, todayISODate } from "@/lib/date";
import type { EquipmentStatus, FitnessLevel, Goal } from "@/types";

export default function Settings() {
  const router = useRouter();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);
  const setEquipment = useProfileStore((s) => s.setEquipment);
  const setLevel = useProfileStore((s) => s.setLevel);
  const settings = useSettingsStore((s) => s.settings);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const startSession = useExamSessionStore((s) => s.startSession);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [exporting, setExporting] = useState(false);

  const retest = () => {
    startSession("retest");
    router.push("/exam");
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await exportAndShareData();
    } catch (e) {
      Alert.alert("Export failed", "Something went wrong exporting your data.");
    } finally {
      setExporting(false);
    }
  };

  const confirmLevelChange = (level: FitnessLevel) => {
    Alert.alert(`Change to Level ${level}?`, `This switches your training track to ${levelInfo[level].name}.`, [
      { text: "Cancel", style: "cancel" },
      { text: "Change", onPress: () => setLevel(level) },
    ]);
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.textDim} style={styles.section}>
        TRAINING LEVEL
      </AppText>
      <Card>
        <AppText variant="h3">
          Level {profile.level} · {levelInfo[profile.level].name}
        </AppText>
        <View style={styles.levelRow}>
          {([1, 2, 3, 4, 5] as FitnessLevel[]).map((lvl) => (
            <Pressable
              key={lvl}
              onPress={() => confirmLevelChange(lvl)}
              style={[styles.levelPill, lvl === profile.level && { backgroundColor: levelInfo[lvl].color }]}
            >
              <AppText variant="body" color={lvl === profile.level ? colors.white : colors.textDim}>
                {lvl}
              </AppText>
            </Pressable>
          ))}
        </View>
        <Button label="Retake Placement Test" variant="secondary" onPress={retest} style={{ marginTop: spacing.sm }} />
      </Card>

      <AppText variant="label" color={colors.textDim} style={styles.section}>
        RACE DAY
      </AppText>
      <Card>
        <Pressable onPress={() => setShowDatePicker(true)}>
          <AppText variant="h2" color={colors.accent}>
            {formatDate(profile.raceDateISO)}
          </AppText>
        </Pressable>
        {showDatePicker ? (
          <DateTimePicker
            value={new Date(profile.raceDateISO)}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            minimumDate={new Date()}
            onChange={(_, date) => {
              setShowDatePicker(Platform.OS === "ios");
              if (date) updateProfile({ raceDateISO: todayISODate(date) });
            }}
          />
        ) : null}
      </Card>

      <AppText variant="label" color={colors.textDim} style={styles.section}>
        GOAL
      </AppText>
      <Card>
        <ChoicePills
          value={profile.goal}
          onChange={(goal: Goal) => updateProfile({ goal })}
          options={[
            { value: "lose", label: "Lose Weight" },
            { value: "maintain", label: "Maintain" },
            { value: "gain", label: "Gain" },
          ]}
        />
      </Card>

      <AppText variant="label" color={colors.textDim} style={styles.section}>
        EQUIPMENT
      </AppText>
      <Card>
        {EQUIPMENT_META.map((item) => (
          <EquipmentToggleRow
            key={item.key}
            label={item.label}
            description={item.description}
            status={profile.equipment[item.key]}
            onChange={(status: EquipmentStatus) =>
              setEquipment({ ...profile.equipment, [item.key]: status })
            }
          />
        ))}
      </Card>

      <AppText variant="label" color={colors.textDim} style={styles.section}>
        PREFERENCES
      </AppText>
      <Card style={styles.prefRow}>
        <AppText variant="body">Haptic Feedback</AppText>
        <Pressable
          onPress={() => setHapticsEnabled(!settings.hapticsEnabled)}
          style={[styles.switchTrack, settings.hapticsEnabled && styles.switchTrackOn]}
        >
          <View style={[styles.switchThumb, settings.hapticsEnabled && styles.switchThumbOn]} />
        </Pressable>
      </Card>
      {settings.reducedMotion ? (
        <AppText variant="caption" color={colors.textFaint} style={{ marginTop: spacing.xs }}>
          Reduce Motion is on at the system level — animations are minimized throughout the app.
        </AppText>
      ) : null}

      <AppText variant="label" color={colors.textDim} style={styles.section}>
        DATA
      </AppText>
      <Button label={exporting ? "Exporting…" : "Export Data as JSON"} variant="secondary" onPress={handleExport} disabled={exporting} />

      <Button label="Done" onPress={() => router.back()} style={{ marginTop: spacing.xl }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: spacing.lg, marginBottom: spacing.xs },
  levelRow: { flexDirection: "row", gap: spacing.xs, marginTop: spacing.sm },
  levelPill: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  prefRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  switchTrack: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.bgCardAlt,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  switchTrackOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  switchThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.textFaint },
  switchThumbOn: { backgroundColor: colors.white, alignSelf: "flex-end" },
});
