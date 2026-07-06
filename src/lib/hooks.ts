"use client";

import { useEffect, useState } from "react";
import useSWR, { mutate as globalMutate } from "swr";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import type {
  ExamResultRow,
  FoodRow,
  ProfileRow,
  RunRow,
  StrengthMapRow,
  WorkoutLogRow,
} from "@/lib/supabase/database.types";
import type { StrengthMap } from "@/types";

export function useUser() {
  const [user, setUser] = useState<User | null | undefined>(undefined);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return user; // undefined = loading, null = signed out
}

export function useProfile(userId: string | null | undefined) {
  const supabase = createClient();
  return useSWR<ProfileRow | null>(
    userId ? ["profile", userId] : null,
    async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId as string).maybeSingle();
      if (error) throw error;
      return data;
    }
  );
}

export function useStrengthMap(userId: string | null | undefined) {
  const supabase = createClient();
  return useSWR<StrengthMapRow | null>(
    userId ? ["strength_map", userId] : null,
    async () => {
      const { data, error } = await supabase
        .from("strength_map")
        .select("*")
        .eq("user_id", userId as string)
        .maybeSingle();
      if (error) throw error;
      return data;
    }
  );
}

export function useWorkoutLogs(userId: string | null | undefined) {
  const supabase = createClient();
  return useSWR<WorkoutLogRow[]>(
    userId ? ["workout_logs", userId] : null,
    async () => {
      const { data, error } = await supabase
        .from("workout_logs")
        .select("*")
        .eq("user_id", userId as string)
        .order("date", { ascending: false });
      if (error) throw error;
      return data ?? [];
    }
  );
}

export function useRuns(userId: string | null | undefined) {
  const supabase = createClient();
  return useSWR<RunRow[]>(
    userId ? ["runs", userId] : null,
    async () => {
      const { data, error } = await supabase
        .from("runs")
        .select("*")
        .eq("user_id", userId as string)
        .order("date", { ascending: false });
      if (error) throw error;
      return data ?? [];
    }
  );
}

export function useFoods(userId: string | null | undefined, dateISO: string) {
  const supabase = createClient();
  return useSWR<FoodRow[]>(
    userId ? ["foods", userId, dateISO] : null,
    async () => {
      const { data, error } = await supabase
        .from("foods")
        .select("*")
        .eq("user_id", userId as string)
        .eq("date", dateISO)
        .order("id", { ascending: true });
      if (error) throw error;
      return data ?? [];
    }
  );
}

export function useExamResults(userId: string | null | undefined) {
  const supabase = createClient();
  return useSWR<ExamResultRow[]>(
    userId ? ["exam_results", userId] : null,
    async () => {
      const { data, error } = await supabase
        .from("exam_results")
        .select("*")
        .eq("user_id", userId as string)
        .order("date", { ascending: false });
      if (error) throw error;
      return data ?? [];
    }
  );
}

export function strengthMapFromRow(row: StrengthMapRow | null | undefined): StrengthMap {
  return {
    endurance: row?.endurance ?? 20,
    speed: row?.speed ?? 20,
    strength: row?.strength ?? 20,
    grip: row?.grip ?? 15,
    power: row?.power ?? 20,
    carry: row?.carry ?? 20,
  };
}

export async function revalidateAll(userId: string) {
  await Promise.all([
    globalMutate(["profile", userId]),
    globalMutate(["strength_map", userId]),
    globalMutate(["workout_logs", userId]),
    globalMutate(["runs", userId]),
    globalMutate(["exam_results", userId]),
  ]);
}
