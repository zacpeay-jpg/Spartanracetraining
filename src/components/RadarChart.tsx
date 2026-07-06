"use client";

import { STRENGTH_AXES, type StrengthAxis } from "@/types";

export interface RadarAxisDatum {
  key: StrengthAxis;
  label: string;
  value: number; // 0-100
}

const COLORS = {
  border: "#37342E",
  accent: "#D65420",
  accentDim: "#8A3A1C",
  textDim: "#A79E8F",
};

function pointFor(cx: number, cy: number, radius: number, value: number, index: number, count: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  const r = radius * (Math.max(0, Math.min(100, value)) / 100);
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

export function RadarChart({
  data,
  size = 280,
  onAxisClick,
}: {
  data: RadarAxisDatum[];
  size?: number;
  onAxisClick?: (key: StrengthAxis) => void;
}) {
  const padding = size < 200 ? 24 : 40;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - padding;
  const count = data.length || STRENGTH_AXES.length;

  const raceReadyPoints = data.map((_, i) => pointFor(cx, cy, radius, 100, i, count)).map((p) => `${p.x},${p.y}`).join(" ");
  const currentPoints = data.map((d, i) => pointFor(cx, cy, radius, d.value, i, count)).map((p) => `${p.x},${p.y}`).join(" ");
  const rings = [0.25, 0.5, 0.75, 1];

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {rings.map((r) => {
        const ringPoints = data.map((_, i) => pointFor(cx, cy, radius, r * 100, i, count)).map((p) => `${p.x},${p.y}`).join(" ");
        return <polygon key={r} points={ringPoints} fill="none" stroke={COLORS.border} strokeWidth={1} opacity={0.5} />;
      })}

      {data.map((_, i) => {
        const p = pointFor(cx, cy, radius, 100, i, count);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={COLORS.border} strokeWidth={1} opacity={0.5} />;
      })}

      <polygon points={raceReadyPoints} fill="none" stroke={COLORS.accentDim} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.7} />
      <polygon points={currentPoints} fill={COLORS.accent} fillOpacity={0.28} stroke={COLORS.accent} strokeWidth={2.5} />

      {data.map((d, i) => {
        const p = pointFor(cx, cy, radius, d.value, i, count);
        return (
          <circle
            key={d.key}
            cx={p.x}
            cy={p.y}
            r={size < 200 ? 3 : 4}
            fill={COLORS.accent}
            className={onAxisClick ? "cursor-pointer" : undefined}
            onClick={() => onAxisClick?.(d.key)}
          />
        );
      })}

      {size >= 200
        ? data.map((d, i) => {
            const labelPoint = pointFor(cx, cy, radius + 22, 100, i, count);
            const anchor = labelPoint.x > cx + 4 ? "start" : labelPoint.x < cx - 4 ? "end" : "middle";
            return (
              <text
                key={d.key}
                x={labelPoint.x}
                y={labelPoint.y}
                fill={COLORS.textDim}
                fontSize={12}
                textAnchor={anchor}
                dominantBaseline="middle"
                className={onAxisClick ? "cursor-pointer" : undefined}
                onClick={() => onAxisClick?.(d.key)}
              >
                {d.label}
              </text>
            );
          })
        : null}
    </svg>
  );
}
