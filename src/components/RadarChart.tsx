import React from "react";
import { Pressable, View } from "react-native";
import Svg, { Circle, Line, Polygon, Text as SvgText } from "react-native-svg";
import { colors } from "@/theme";
import type { StrengthAxis } from "@/types";

export interface RadarAxisDatum {
  key: StrengthAxis;
  label: string;
  value: number; // 0-100
  ghostValue?: number;
}

interface RadarChartProps {
  data: RadarAxisDatum[];
  size?: number;
  onAxisPress?: (key: StrengthAxis) => void;
}

function pointFor(cx: number, cy: number, radius: number, value: number, index: number, count: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  const r = radius * (Math.max(0, Math.min(100, value)) / 100);
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

export function RadarChart({ data, size = 280, onAxisPress }: RadarChartProps) {
  const padding = 40;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - padding;
  const count = data.length;

  const raceReadyPoints = data
    .map((_, i) => pointFor(cx, cy, radius, 100, i, count))
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

  const currentPoints = data
    .map((d, i) => pointFor(cx, cy, radius, d.value, i, count))
    .map((p) => `${p.x},${p.y}`)
    .join(" ");

  const hasGhost = data.some((d) => d.ghostValue !== undefined);
  const ghostPoints = hasGhost
    ? data
        .map((d, i) => pointFor(cx, cy, radius, d.ghostValue ?? d.value, i, count))
        .map((p) => `${p.x},${p.y}`)
        .join(" ")
    : null;

  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        {rings.map((r) => {
          const ringPoints = data
            .map((_, i) => pointFor(cx, cy, radius, r * 100, i, count))
            .map((p) => `${p.x},${p.y}`)
            .join(" ");
          return (
            <Polygon
              key={r}
              points={ringPoints}
              fill="none"
              stroke={colors.border}
              strokeWidth={1}
              opacity={0.5}
            />
          );
        })}

        {data.map((_, i) => {
          const p = pointFor(cx, cy, radius, 100, i, count);
          return <Line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={colors.border} strokeWidth={1} opacity={0.5} />;
        })}

        <Polygon points={raceReadyPoints} fill="none" stroke={colors.accentDim} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.7} />

        {ghostPoints ? (
          <Polygon points={ghostPoints} fill={colors.textFaint} fillOpacity={0.08} stroke={colors.textFaint} strokeWidth={1.5} strokeDasharray="3 3" />
        ) : null}

        <Polygon points={currentPoints} fill={colors.accent} fillOpacity={0.28} stroke={colors.accent} strokeWidth={2.5} />

        {data.map((d, i) => {
          const p = pointFor(cx, cy, radius, d.value, i, count);
          return <Circle key={d.key} cx={p.x} cy={p.y} r={4} fill={colors.accent} />;
        })}

        {data.map((d, i) => {
          const labelPoint = pointFor(cx, cy, radius + 24, 100, i, count);
          const anchor = labelPoint.x > cx + 4 ? "start" : labelPoint.x < cx - 4 ? "end" : "middle";
          return (
            <SvgText
              key={d.key}
              x={labelPoint.x}
              y={labelPoint.y}
              fill={colors.textDim}
              fontSize={12}
              textAnchor={anchor}
              alignmentBaseline="middle"
            >
              {d.label}
            </SvgText>
          );
        })}
      </Svg>

      {/* Invisible touch targets over each axis label/point for tap-to-inspect. */}
      {onAxisPress
        ? data.map((d, i) => {
            const p = pointFor(cx, cy, radius, d.value, i, count);
            return (
              <Pressable
                key={d.key}
                onPress={() => onAxisPress(d.key)}
                hitSlop={16}
                style={{ position: "absolute", left: p.x - 16, top: p.y - 16, width: 32, height: 32 }}
              />
            );
          })
        : null}
    </View>
  );
}
