import type { ReactNode } from "react";

export function OnboardingShell({
  step,
  totalSteps,
  title,
  subtitle,
  children,
}: {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col px-6 pb-10 pt-8 safe-top safe-bottom">
      <div className="mb-6 flex gap-1.5">
        {Array.from({ length: totalSteps }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${i < step ? "bg-accent" : "bg-bg-card-alt"}`}
          />
        ))}
      </div>
      <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
      {subtitle ? <p className="mt-2 text-ink-dim">{subtitle}</p> : null}
      <div className="mt-6 flex-1">{children}</div>
    </main>
  );
}
