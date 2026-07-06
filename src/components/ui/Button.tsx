import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
}

const variants: Record<string, string> = {
  primary: "bg-accent text-white active:bg-accent-dim",
  secondary: "bg-bg-card-alt text-ink border border-border active:bg-bg-elevated",
  ghost: "bg-transparent text-ink-dim active:bg-bg-card-alt",
  danger: "bg-danger/90 text-white active:bg-danger",
};

export function Button({ variant = "primary", className = "", disabled, ...props }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={`min-h-[44px] rounded-full px-5 py-3 text-base font-medium transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
