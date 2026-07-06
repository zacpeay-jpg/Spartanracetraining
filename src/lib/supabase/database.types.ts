export type Sex = "male" | "female";
export type Goal = "lose" | "maintain" | "gain";
export type FitnessLevel = 1 | 2 | 3 | 4 | 5;
export type MealSection = "breakfast" | "lunch" | "dinner" | "snack";
export type EquipmentKey =
  | "pullUpBar"
  | "dumbbells"
  | "sandbag"
  | "bucket"
  | "treadmill"
  | "outdoorAccess";
export type EquipmentStatus = "have" | "na";
export type Equipment = Record<EquipmentKey, EquipmentStatus>;

export interface ProfileRow {
  id: string;
  name: string;
  age: number;
  sex: Sex;
  height_in: number;
  weight_lb: number;
  goal: Goal;
  level: FitnessLevel;
  race_date: string;
  equipment: Equipment;
  start_date: string;
  exam_done: boolean;
  created_at: string;
}

export interface StrengthMapRow {
  user_id: string;
  endurance: number;
  speed: number;
  strength: number;
  grip: number;
  power: number;
  carry: number;
  updated_at: string;
}

export interface WorkoutLogRow {
  id: string;
  user_id: string;
  date: string;
  workout_name: string;
  level: FitnessLevel;
}

export interface RunRow {
  id: string;
  user_id: string;
  date: string;
  seconds: number;
  miles: number;
}

export interface FoodRow {
  id: string;
  user_id: string;
  date: string;
  meal: MealSection;
  name: string;
  calories: number;
  protein: number;
}

export interface ExamResultRow {
  id: string;
  user_id: string;
  date: string;
  results: unknown;
  placed_level: FitnessLevel;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: ProfileRow;
        Insert: Partial<ProfileRow> & { id: string };
        Update: Partial<ProfileRow>;
        Relationships: [];
      };
      strength_map: {
        Row: StrengthMapRow;
        Insert: Partial<StrengthMapRow> & { user_id: string };
        Update: Partial<StrengthMapRow>;
        Relationships: [];
      };
      workout_logs: {
        Row: WorkoutLogRow;
        Insert: Partial<WorkoutLogRow> & { user_id: string; workout_name: string; level: FitnessLevel };
        Update: Partial<WorkoutLogRow>;
        Relationships: [];
      };
      runs: {
        Row: RunRow;
        Insert: Partial<RunRow> & { user_id: string; seconds: number; miles: number };
        Update: Partial<RunRow>;
        Relationships: [];
      };
      foods: {
        Row: FoodRow;
        Insert: Partial<FoodRow> & { user_id: string; meal: MealSection; name: string; calories: number };
        Update: Partial<FoodRow>;
        Relationships: [];
      };
      exam_results: {
        Row: ExamResultRow;
        Insert: Partial<ExamResultRow> & { user_id: string; results: unknown; placed_level: FitnessLevel };
        Update: Partial<ExamResultRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
