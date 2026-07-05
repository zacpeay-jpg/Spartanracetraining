import React from "react";
import { Text as RNText, TextProps, TextStyle } from "react-native";
import { colors, type } from "@/theme";

type Variant = keyof typeof type;

interface Props extends TextProps {
  variant?: Variant;
  color?: string;
  style?: TextStyle | TextStyle[];
}

export function AppText({ variant = "body", color, style, children, ...rest }: Props) {
  return (
    <RNText
      style={[type[variant], { color: color ?? colors.text }, style as TextStyle]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
