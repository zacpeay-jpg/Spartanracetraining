"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";

export function AddFoodForm({
  onAdd,
  onCancel,
}: {
  onAdd: (name: string, calories: number, protein: number) => void | Promise<void>;
  onCancel: () => void;
}) {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [saving, setSaving] = useState(false);

  const canSave = name.trim().length > 0 && Number(calories) >= 0;

  async function handleAdd() {
    setSaving(true);
    try {
      await onAdd(name.trim(), Number(calories) || 0, Number(protein) || 0);
      setName("");
      setCalories("");
      setProtein("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-2 rounded-lg border border-border bg-bg-card-alt p-3">
      <TextField label="Food" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Grilled chicken" />
      <div className="mt-2 grid grid-cols-2 gap-2">
        <TextField label="Calories" type="number" inputMode="numeric" value={calories} onChange={(e) => setCalories(e.target.value)} />
        <TextField label="Protein (g)" type="number" inputMode="numeric" value={protein} onChange={(e) => setProtein(e.target.value)} />
      </div>
      <div className="mt-3 flex gap-2">
        <Button variant="ghost" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleAdd} disabled={!canSave || saving}>
          {saving ? "Adding..." : "Add"}
        </Button>
      </div>
    </div>
  );
}
