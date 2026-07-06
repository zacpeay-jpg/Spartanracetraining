"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser, useProfile, revalidateAll } from "@/lib/hooks";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { ChoicePills } from "@/components/ui/ChoicePills";
import type { Goal, ProfileRow, Sex } from "@/lib/supabase/database.types";

export default function SettingsPage() {
  const router = useRouter();
  const { notify } = useToast();
  const user = useUser();
  const { data: profile, isLoading } = useProfile(user?.id);
  const [form, setForm] = useState<ProfileRow | null>(null);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (profile) setForm(profile);
  }, [profile]);

  async function handleSave() {
    if (!user || !form) return;
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profiles")
        .update({
          name: form.name,
          age: form.age,
          sex: form.sex,
          height_in: form.height_in,
          weight_lb: form.weight_lb,
          goal: form.goal,
          race_date: form.race_date,
        })
        .eq("id", user.id);
      if (error) throw error;
      await revalidateAll(user.id);
      notify("Profile saved.", "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't save your profile.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function handleExport() {
    if (!user) return;
    setExporting(true);
    try {
      const supabase = createClient();
      const [profileRes, strengthRes, workoutsRes, runsRes, foodsRes, examRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("strength_map").select("*").eq("user_id", user.id).maybeSingle(),
        supabase.from("workout_logs").select("*").eq("user_id", user.id),
        supabase.from("runs").select("*").eq("user_id", user.id),
        supabase.from("foods").select("*").eq("user_id", user.id),
        supabase.from("exam_results").select("*").eq("user_id", user.id),
      ]);

      const payload = {
        profile: profileRes.data,
        strengthMap: strengthRes.data,
        workoutLogs: workoutsRes.data,
        runs: runsRes.data,
        foods: foodsRes.data,
        examResults: examRes.data,
        exportedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "spartan-trainer-export.json";
      a.click();
      URL.revokeObjectURL(url);
      notify("Export downloaded.", "success");
    } catch (err) {
      notify(err instanceof Error ? err.message : "Couldn't export your data.", "error");
    } finally {
      setExporting(false);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (!user || isLoading || !form) {
    return (
      <main className="px-5 pt-6">
        <div className="h-40 animate-pulse rounded-card bg-bg-card" />
      </main>
    );
  }

  return (
    <main className="px-5 pt-6 pb-4">
      <div className="text-xs uppercase tracking-wide text-accent">Settings</div>
      <h1 className="mt-1 font-display text-2xl font-bold text-ink">Your Profile</h1>

      <div className="mt-5 space-y-4">
        <TextField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Age"
            type="number"
            inputMode="numeric"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
          />
          <div>
            <span className="mb-1 block text-xs uppercase tracking-wide text-ink-dim">Sex</span>
            <ChoicePills<Sex>
              value={form.sex}
              onChange={(v) => setForm({ ...form, sex: v })}
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
              ]}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            label="Height (in)"
            type="number"
            inputMode="numeric"
            value={form.height_in}
            onChange={(e) => setForm({ ...form, height_in: Number(e.target.value) })}
          />
          <TextField
            label="Weight (lb)"
            type="number"
            inputMode="numeric"
            value={form.weight_lb}
            onChange={(e) => setForm({ ...form, weight_lb: Number(e.target.value) })}
          />
        </div>
        <div>
          <span className="mb-1 block text-xs uppercase tracking-wide text-ink-dim">Goal</span>
          <ChoicePills<Goal>
            value={form.goal}
            onChange={(v) => setForm({ ...form, goal: v })}
            options={[
              { value: "lose", label: "Lose Weight" },
              { value: "maintain", label: "Maintain" },
              { value: "gain", label: "Gain Muscle" },
            ]}
          />
        </div>
        <TextField
          label="Race Date"
          type="date"
          value={form.race_date}
          onChange={(e) => setForm({ ...form, race_date: e.target.value })}
        />
      </div>

      <Button className="mt-6 w-full" onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save Profile"}
      </Button>

      <div className="mt-8 space-y-3">
        <Button variant="secondary" className="w-full" onClick={() => router.push("/exam?mode=retake")}>
          Retake Entrance Exam
        </Button>
        <Button variant="secondary" className="w-full" onClick={handleExport} disabled={exporting}>
          {exporting ? "Exporting..." : "Export All Data (JSON)"}
        </Button>
        <Button variant="danger" className="w-full" onClick={handleSignOut}>
          Sign Out
        </Button>
      </div>
    </main>
  );
}
