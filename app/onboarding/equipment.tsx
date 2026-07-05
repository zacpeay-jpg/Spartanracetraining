import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { EquipmentToggleRow } from "@/components/EquipmentToggleRow";
import { EQUIPMENT_META } from "@/data/equipment";
import { colors, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import type { Equipment, EquipmentStatus } from "@/types";

export default function OnboardingEquipment() {
  const router = useRouter();
  const profile = useProfileStore((s) => s.profile);
  const setEquipment = useProfileStore((s) => s.setEquipment);
  const [equipment, setLocalEquipment] = useState<Equipment>(profile.equipment);

  const update = (key: keyof Equipment, status: EquipmentStatus) => {
    setLocalEquipment((prev) => ({ ...prev, [key]: status }));
  };

  const handleContinue = () => {
    setEquipment(equipment);
    router.push("/onboarding/level-choice");
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        STEP 2 OF 3
      </AppText>
      <AppText variant="h1" style={styles.title}>
        Your Gear
      </AppText>
      <AppText variant="body" color={colors.textDim} style={styles.sub}>
        Mark what you have access to. We'll substitute exercises automatically for anything N/A.
      </AppText>

      <View style={styles.list}>
        {EQUIPMENT_META.map((item) => (
          <EquipmentToggleRow
            key={item.key}
            label={item.label}
            description={item.description}
            status={equipment[item.key]}
            onChange={(status) => update(item.key, status)}
          />
        ))}
      </View>

      <Button label="Continue" onPress={handleContinue} style={styles.cta} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: spacing.xxs },
  sub: { marginTop: spacing.xs, marginBottom: spacing.md },
  list: { marginBottom: spacing.lg },
  cta: { marginTop: spacing.sm },
});
