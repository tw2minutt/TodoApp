import type { InputHTMLAttributes } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  error?: string;
}

export function TextInput({ id, label, error, className = "", ...props }: TextInputProps) {
  return (
    <div className="grid gap-1.5">
      {label && <label className="text-sm font-medium" htmlFor={id}>{label}</label>}
      <input
        id={id}
        className={`min-w-0 rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-2.5 text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted-strong)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--focus-ring)] ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <p className="text-xs text-[var(--error)]" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}
