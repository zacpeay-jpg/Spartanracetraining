import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { ChoicePills } from "@/components/ui/ChoicePills";
import { colors, spacing } from "@/theme";
import { useProfileStore } from "@/store/profileStore";
import { cmToFeetInches, feetInchesToCm, kgToLbs, lbsToKg } from "@/lib/units";
import type { Sex } from "@/types";

export default function OnboardingProfile() {
  const router = useRouter();
  const profile = useProfileStore((s) => s.profile);
  const updateProfile = useProfileStore((s) => s.updateProfile);

  const heightImperial = cmToFeetInches(profile.heightCm);
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(String(profile.age));
  const [feet, setFeet] = useState(String(heightImperial.feet));
  const [inches, setInches] = useState(String(heightImperial.inches));
  const [weightLbs, setWeightLbs] = useState(String(Math.round(kgToLbs(profile.weightKg))));
  const [sex, setSex] = useState<Sex>(profile.sex);

  const canContinue = name.trim().length > 0 && Number(age) > 0 && Number(weightLbs) > 0;

  const handleContinue = () => {
    updateProfile({
      name: name.trim(),
      age: Math.round(Number(age)) || profile.age,
      heightCm: Math.round(feetInchesToCm(Number(feet) || 0, Number(inches) || 0)),
      weightKg: Math.round(lbsToKg(Number(weightLbs) || 0) * 10) / 10,
      sex,
    });
    router.push("/onboarding/equipment");
  };

  return (
    <Screen>
      <AppText variant="label" color={colors.accent}>
        STEP 1 OF 3
      </AppText>
      <AppText variant="h1" style={styles.title}>
        About You
      </AppText>
      <AppText variant="body" color={colors.textDim} style={styles.sub}>
        We use this to calculate your calorie target and personalize training.
      </AppText>

      <View style={styles.form}>
        <TextField label="Name" value={name} onChangeText={setName} placeholder="Your name" />
        <TextField
          label="Age"
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          suffix="yrs"
        />
        <View style={styles.rowFields}>
          <View style={{ flex: 1 }}>
            <TextField label="Height (ft)" value={feet} onChangeText={setFeet} keyboardType="number-pad" />
          </View>
          <View style={{ flex: 1 }}>
            <TextField label="Height (in)" value={inches} onChangeText={setInches} keyboardType="number-pad" />
          </View>
        </View>
        <TextField
          label="Weight"
          value={weightLbs}
          onChangeText={setWeightLbs}
          keyboardType="number-pad"
          suffix="lbs"
        />
        <ChoicePills
          label="Sex"
          value={sex}
          onChange={setSex}
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ]}
        />
      </View>

      <Button label="Continue" onPress={handleContinue} disabled={!canContinue} style={styles.cta} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { marginTop: spacing.xxs },
  sub: { marginTop: spacing.xs, marginBottom: spacing.lg },
  form: { gap: 0 },
  rowFields: { flexDirection: "row", gap: spacing.sm },
  cta: { marginTop: spacing.sm },
});
