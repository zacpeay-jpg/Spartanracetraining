import { Platform } from "react-native";

export const colors = {
  bg: "#111111",
  bgElevated: "#1A1918",
  bgCard: "#201F1D",
  bgCardAlt: "#26241F",
  border: "#37342E",
  borderFaint: "#2A2825",
  iron: "#3A3A3A",
  mud: "#5C5347",
  accent: "#D65420",
  accentDim: "#8A3A1C",
  accentFaint: "rgba(214, 84, 32, 0.16)",
  text: "#EDE7DD",
  textDim: "#A79E8F",
  textFaint: "#6E675C",
  success: "#7CA982",
  danger: "#C1473A",
  warning: "#D6A94F",
  white: "#FFFFFF",
  black: "#000000",
  overlay: "rgba(0,0,0,0.6)",
} as const;

export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 18,
  xl: 26,
  pill: 999,
} as const;

// Heavy condensed display font for hero numbers (timers/distances/countdowns).
// Falls back to system condensed-ish weights since we ship no custom font file for v1.
export const fonts = {
  display: Platform.select({
    ios: "AvenirNextCondensed-Heavy",
    android: "sans-serif-condensed",
    default: "System",
  }),
  displayMedium: Platform.select({
    ios: "AvenirNextCondensed-DemiBold",
    android: "sans-serif-condensed-medium",
    default: "System",
  }),
  body: Platform.select({
    ios: "System",
    android: "sans-serif",
    default: "System",
  }),
} as const;

export const type = {
  hero: { fontFamily: fonts.display, fontSize: 72, letterSpacing: 0.5 },
  h1: { fontFamily: fonts.display, fontSize: 34, letterSpacing: 0.3 },
  h2: { fontFamily: fonts.displayMedium, fontSize: 24, letterSpacing: 0.2 },
  h3: { fontFamily: fonts.displayMedium, fontSize: 18 },
  body: { fontFamily: fonts.body, fontSize: 16 },
  bodySmall: { fontFamily: fonts.body, fontSize: 14 },
  caption: { fontFamily: fonts.body, fontSize: 12 },
  label: {
    fontFamily: fonts.body,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: "uppercase" as const,
  },
} as const;

export const shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;

export const levelInfo: Record<
  number,
  { name: string; blurb: string; color: string }
> = {
  1: { name: "Foundation", blurb: "Sedentary, out of shape, building from zero.", color: "#8A7C6A" },
  2: { name: "Mover", blurb: "Overweight but active in daily life.", color: "#A98A5A" },
  3: { name: "Healthy", blurb: "Healthy weight, in shape, not yet trained.", color: "#D6A94F" },
  4: { name: "Athlete", blurb: "Fit and capable of most workouts.", color: "#C1673A" },
  5: { name: "Spartan", blurb: "Race-ready. Maintenance mode.", color: "#D65420" },
};
