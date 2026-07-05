import type { EquipmentKey, StrengthAxis } from "@/types";

export type LogMetric = "reps" | "durationSec" | "weightKg" | "distanceM";

export interface ExerciseDef {
  id: string;
  name: string;
  description: string;
  category: "run" | "strength" | "grip" | "power" | "carry" | "mobility";
  axisTags: StrengthAxis[];
  primaryMetric: LogMetric;
  /** Value on primaryMetric considered "Spartan-ready" (100 score) for the scoring engine. */
  target100: number;
  equipmentRequired?: EquipmentKey;
  /** exerciseId to substitute when equipmentRequired is marked N/A. */
  substituteId?: string;
}

export const EXERCISES: ExerciseDef[] = [
  {
    id: "pushup",
    name: "Push-Up",
    description: "Standard push-up: hands under shoulders, chest to floor, full lockout at top.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "reps",
    target100: 50,
  },
  {
    id: "squat",
    name: "Bodyweight Squat",
    description: "Feet shoulder-width, hips back and down past parallel, drive up through heels.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "reps",
    target100: 80,
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    description: "Hold a dumbbell vertically at your chest, squat to depth, keep torso upright.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "reps",
    equipmentRequired: "dumbbells",
    substituteId: "squat",
    target100: 40,
  },
  {
    id: "lunge",
    name: "Walking Lunge",
    description: "Step forward into a lunge, back knee to just above floor, alternate legs.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "reps",
    target100: 40,
  },
  {
    id: "dumbbell-press",
    name: "Dumbbell Shoulder Press",
    description: "Press dumbbells from shoulder height to full overhead lockout.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "reps",
    equipmentRequired: "dumbbells",
    substituteId: "pushup",
    target100: 30,
  },
  {
    id: "burpee",
    name: "Burpee",
    description: "Drop to a plank, chest to floor, jump feet in, explosive jump with arms overhead.",
    category: "power",
    axisTags: ["power"],
    primaryMetric: "reps",
    target100: 60,
  },
  {
    id: "mountain-climbers",
    name: "Mountain Climbers",
    description: "Plank position, drive knees to chest alternating at a fast pace.",
    category: "power",
    axisTags: ["power"],
    primaryMetric: "reps",
    target100: 60,
  },
  {
    id: "box-jump",
    name: "Broad/Box Jump",
    description: "Explosive two-foot jump for distance or onto a stable elevated surface.",
    category: "power",
    axisTags: ["power"],
    primaryMetric: "reps",
    target100: 20,
  },
  {
    id: "pullup",
    name: "Pull-Up",
    description: "Dead hang to chin fully over the bar, controlled descent to full extension.",
    category: "grip",
    axisTags: ["grip"],
    primaryMetric: "reps",
    equipmentRequired: "pullUpBar",
    substituteId: "dumbbell-row",
    target100: 15,
  },
  {
    id: "dumbbell-row",
    name: "Dumbbell Row",
    description: "Hinge at hips, row a dumbbell to your ribcage, squeeze shoulder blade.",
    category: "strength",
    axisTags: ["strength", "grip"],
    primaryMetric: "reps",
    equipmentRequired: "dumbbells",
    target100: 40,
  },
  {
    id: "dead-hang",
    name: "Dead Hang",
    description: "Hang from a pull-up bar with arms fully extended, shoulders active.",
    category: "grip",
    axisTags: ["grip"],
    primaryMetric: "durationSec",
    equipmentRequired: "pullUpBar",
    substituteId: "towel-hang",
    target100: 90,
  },
  {
    id: "towel-hang",
    name: "Towel/Doorframe Hang",
    description: "Grip a towel over a sturdy door or beam and hang, building crush grip endurance.",
    category: "grip",
    axisTags: ["grip"],
    primaryMetric: "durationSec",
    target100: 60,
  },
  {
    id: "farmer-carry",
    name: "Farmer Carry",
    description: "Carry a heavy dumbbell or kettlebell in each hand, walk tall with braced core.",
    category: "carry",
    axisTags: ["carry", "grip"],
    primaryMetric: "durationSec",
    equipmentRequired: "dumbbells",
    substituteId: "bucket-carry",
    target100: 120,
  },
  {
    id: "sandbag-carry",
    name: "Sandbag Carry",
    description: "Carry a sandbag on shoulder or bear-hug style across a set distance.",
    category: "carry",
    axisTags: ["carry"],
    primaryMetric: "durationSec",
    equipmentRequired: "sandbag",
    substituteId: "bucket-carry",
    target100: 120,
  },
  {
    id: "bucket-carry",
    name: "Bucket Carry",
    description: "Fill a bucket (water/sand) and carry it a set distance, switching arms as needed.",
    category: "carry",
    axisTags: ["carry"],
    primaryMetric: "durationSec",
    equipmentRequired: "bucket",
    target100: 120,
  },
  {
    id: "sandbag-getup",
    name: "Sandbag Get-Up",
    description: "From lying down, work a sandbag up to a standing overhead or shoulder position.",
    category: "power",
    axisTags: ["power", "carry"],
    primaryMetric: "reps",
    equipmentRequired: "sandbag",
    substituteId: "burpee",
    target100: 20,
  },
  {
    id: "hill-repeat",
    name: "Hill Repeats",
    description: "Run hard up a hill or incline, walk down for recovery, repeat.",
    category: "run",
    axisTags: ["endurance", "power"],
    primaryMetric: "reps",
    equipmentRequired: "outdoorAccess",
    substituteId: "box-jump",
    target100: 10,
  },
  {
    id: "broken-run",
    name: "Broken Run",
    description: "Run segments interrupted by burpees, carries, or bodyweight work — race-day simulation.",
    category: "run",
    axisTags: ["endurance", "power"],
    primaryMetric: "durationSec",
    target100: 1800,
  },
  {
    id: "spear-throw",
    name: "Spear Throw Practice",
    description: "Practice a fixed throwing stance and follow-through toward a target (or shadow rep).",
    category: "power",
    axisTags: ["power"],
    primaryMetric: "reps",
    target100: 20,
  },
  {
    id: "wall-climb",
    name: "Wall Climb Progression",
    description: "Practice mounting and clearing a shoulder-height wall or sturdy ledge.",
    category: "power",
    axisTags: ["power", "grip"],
    primaryMetric: "reps",
    target100: 10,
  },
  {
    id: "monkey-bar-sim",
    name: "Monkey Bar Simulation",
    description: "Rung-to-rung swings on a bar, or towel-grip walking lunges to build grip transfer.",
    category: "grip",
    axisTags: ["grip"],
    primaryMetric: "reps",
    equipmentRequired: "pullUpBar",
    substituteId: "towel-hang",
    target100: 15,
  },
  {
    id: "plank",
    name: "Plank",
    description: "Forearm plank, straight line from head to heels, brace core and glutes.",
    category: "strength",
    axisTags: ["strength"],
    primaryMetric: "durationSec",
    target100: 180,
  },
  {
    id: "jog-interval",
    name: "Jog/Walk Interval",
    description: "Alternate jogging and walking segments to build a base aerobic engine.",
    category: "run",
    axisTags: ["endurance"],
    primaryMetric: "durationSec",
    target100: 1800,
  },
];

export function getExercise(id: string): ExerciseDef {
  const e = EXERCISES.find((x) => x.id === id);
  if (!e) throw new Error(`Unknown exercise ${id}`);
  return e;
}

export function resolveExerciseForEquipment(
  id: string,
  equipment: Record<EquipmentKey, "have" | "na">
): ExerciseDef {
  const def = getExercise(id);
  if (def.equipmentRequired && equipment[def.equipmentRequired] === "na" && def.substituteId) {
    return resolveExerciseForEquipment(def.substituteId, equipment);
  }
  return def;
}
