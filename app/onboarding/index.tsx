import React from "react";
import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "@/components/ui/Screen";
import { AppText } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { colors, spacing } from "@/theme";

export default function OnboardingWelcome() {
  const router = useRouter();

  return (
    <Screen scroll={false}>
      <View style={styles.body}>
        <View>
          <AppText variant="label" color={colors.accent}>
            SPARTAN SUPER · 10K · ~25 OBSTACLES
          </AppText>
          <AppText variant="hero" style={styles.title}>
            SPARTAN{"\n"}TRAINER
          </AppText>
          <AppText variant="body" color={colors.textDim} style={styles.sub}>
            Mud, iron, and trail. A training companion built to get you to the start line ready —
            and to the finish line standing.
          </AppText>
        </View>
        <View style={styles.footer}>
          <Button label="Get Started" onPress={() => router.push("/onboarding/profile")} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: "space-between", paddingVertical: spacing.xl },
  title: { marginTop: spacing.sm },
  sub: { marginTop: spacing.md, maxWidth: 320 },
  footer: { gap: spacing.sm },
});
