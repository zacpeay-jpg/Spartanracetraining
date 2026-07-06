import type { InputHTMLAttributes } from "react";

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function TextField({ label, className = "", id, ...props }: TextFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <label htmlFor={fieldId} className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-ink-dim">{label}</span>
      <input
        id={fieldId}
        className={`min-h-[44px] w-full rounded-lg border border-border bg-bg-card-alt px-3 py-2 text-base text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none ${className}`}
        {...props}
      />
    </label>
  );
}
