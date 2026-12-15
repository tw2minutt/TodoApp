const button = "inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-1 text-xs font-medium motion-safe:transition-colors motion-safe:duration-[120ms] motion-safe:ease-out disabled:cursor-not-allowed disabled:opacity-70";

export const controlClass = `${button} border-[var(--border)] enabled:hover:bg-[var(--panel-soft)]`;
export const primaryClass = `${button} border-transparent bg-[var(--accent)] text-[var(--accent-text)] enabled:hover:bg-accent-strong enabled:hover:text-on-accent-strong`;
export const filterClass = "whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--panel)] px-3 py-1 text-[11px]/[14px] font-medium text-[var(--muted)] hover:bg-[var(--panel-soft)] aria-pressed:border-transparent aria-pressed:bg-[var(--accent)] aria-pressed:text-[var(--accent-text)]";
export const inputClass = "min-w-0 rounded-lg border border-[var(--border)] px-3 text-[var(--text)] placeholder:text-[var(--muted)] placeholder:opacity-100";
export const badgeClass = "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px]/[14px] font-medium";
export const pillClass = `${badgeClass} font-telemetry tabular-nums text-[var(--muted)]`;
export const headingClass = "flex items-center gap-2 font-heading text-base/6 font-semibold tracking-[-0.1px]";
