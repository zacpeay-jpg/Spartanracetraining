"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";

export function ManualRunForm({ onSave }: { onSave: (seconds: number, miles: number) => void | Promise<void> }) {
  const [miles, setMiles] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [saving, setSaving] = useState(false);

  const milesNum = Number(miles);
  const totalSec = (Number(minutes) || 0) * 60 + (Number(seconds) || 0);
  const canSave = milesNum > 0 && totalSec > 0;

  async function handleSave() {
    setSaving(true);
    try {
      await onSave(totalSec, milesNum);
      setMiles("");
      setMinutes("");
      setSeconds("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-card border border-border bg-bg-card p-4">
      <div className="mb-3 text-xs uppercase tracking-wide text-ink-dim">Log a Run Manually</div>
      <div className="grid grid-cols-3 gap-3">
        <TextField label="Miles" type="number" inputMode="decimal" value={miles} onChange={(e) => setMiles(e.target.value)} />
        <TextField label="Minutes" type="number" inputMode="numeric" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
        <TextField label="Seconds" type="number" inputMode="numeric" value={seconds} onChange={(e) => setSeconds(e.target.value)} />
      </div>
      <Button className="mt-4 w-full" variant="secondary" onClick={handleSave} disabled={!canSave || saving}>
        {saving ? "Saving..." : "Save Run"}
      </Button>
    </div>
  );
}
