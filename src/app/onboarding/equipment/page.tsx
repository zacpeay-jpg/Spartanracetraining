"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/OnboardingShell";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EQUIPMENT_META } from "@/data/equipment";
import { loadDraft, saveDraft, type OnboardingDraft } from "@/lib/onboardingDraft";
import type { EquipmentKey } from "@/lib/supabase/database.types";

export default function OnboardingEquipmentPage() {
  const router = useRouter();
  const [draft, setDraft] = useState<OnboardingDraft | null>(null);

  useEffect(() => {
    setDraft(loadDraft());
  }, []);

  if (!draft) return null;

  function toggle(key: EquipmentKey) {
    setDraft((d) => {
      if (!d) return d;
      const current = d.equipment[key];
      return { ...d, equipment: { ...d.equipment, [key]: current === "have" ? "na" : "have" } };
    });
  }

  function next() {
    saveDraft(draft!);
    router.push("/onboarding/level");
  }

  function back() {
    saveDraft(draft!);
    router.push("/onboarding");
  }

  return (
    <OnboardingShell
      step={2}
      totalSteps={4}
      title="What have you got?"
      subtitle="We'll substitute exercises automatically for anything you don't have."
    >
      <div className="space-y-2">
        {EQUIPMENT_META.map((item) => {
          const have = draft.equipment[item.key] === "have";
          return (
            <Card
              key={item.key}
              className="flex cursor-pointer items-center justify-between"
              onClick={() => toggle(item.key)}
            >
              <div>
                <div className="font-medium text-ink">{item.label}</div>
                <div className="text-sm text-ink-dim">{item.description}</div>
              </div>
              <div
                className={`flex h-7 w-12 shrink-0 items-center rounded-full px-1 transition-colors ${
                  have ? "bg-accent justify-end" : "bg-bg-card-alt justify-start"
                }`}
              >
                <div className="h-5 w-5 rounded-full bg-white" />
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 flex gap-3">
        <Button variant="secondary" onClick={back} className="flex-1">
          Back
        </Button>
        <Button onClick={next} className="flex-1">
          Continue
        </Button>
      </div>
    </OnboardingShell>
  );
}
