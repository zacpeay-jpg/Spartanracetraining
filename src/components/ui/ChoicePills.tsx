export function ChoicePills<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              active
                ? "border-accent bg-accent-faint text-accent"
                : "border-border bg-bg-card-alt text-ink-dim"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
