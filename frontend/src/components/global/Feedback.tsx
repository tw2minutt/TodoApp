import type { ReactNode } from "react";

interface FeedbackProps {
  children: ReactNode;
  className?: string;
}

export function LoadingState({ children, className = "" }: FeedbackProps) {
  return (
    <div className={`flex items-center justify-center gap-2 p-6 text-sm text-[var(--muted)] ${className}`} role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--accent)]" />
      {children}
    </div>
  );
}

export function ErrorMessage({ children, className = "" }: FeedbackProps) {
  return (
    <p className={`rounded-md border border-[var(--error-bg)] bg-[var(--panel)] p-3 text-sm text-[var(--error)] ${className}`} role="alert">
      {children}
    </p>
  );
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-2 px-4 py-10 text-center">
      <h2 className="text-base font-semibold text-[var(--text)]">{title}</h2>
      {description && <p className="max-w-md text-sm text-[var(--muted)]">{description}</p>}
      {action}
    </div>
  );
}
