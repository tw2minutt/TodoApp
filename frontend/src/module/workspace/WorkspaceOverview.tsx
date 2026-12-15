import { DocumentTextIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { SuggestionCard } from "./todos/SuggestionCard";
import type { WorkspaceContextDto } from "../../api/workspace/contexts/context.dto";
import type { TodoItemDto } from "../../api/workspace/todos/todo.dto";
import { t } from "../../i18n/vi/i18n3";
import type { ReviewAction } from "../../types/domain";
import { headingClass } from "../../styles/workspaceClasses";

export default function WorkspaceOverview({ workspace, suggestions, loading, busy, onReview }: {
  workspace: WorkspaceContextDto | null;
  suggestions: TodoItemDto[];
  loading: boolean;
  busy: boolean;
  onReview: (id: number, action: ReviewAction) => void;
}) {
  const summaryClass = "rounded-xl border border-[var(--border)] bg-[var(--panel-dark)] p-4";

  return (
    <main id="ai-assist-panel" tabIndex={-1} aria-label={t("workspace.assist")} className="flex min-w-0 flex-1 flex-col gap-4 p-4 [container-type:inline-size]">
      <section className={`${summaryClass} grid gap-2`} aria-labelledby="rolling-summary-title">
        <h2 id="rolling-summary-title" className={headingClass}>
          <DocumentTextIcon className="size-[18px] shrink-0 text-[var(--accent)]" /> {t("workspace.summary")}
        </h2>
        {workspace?.description && <p className="max-w-prose whitespace-pre-wrap break-words">{workspace.description}</p>}
        <p className="max-w-prose whitespace-pre-wrap break-words text-[var(--muted)]">
          {loading ? t("loading") : workspace ? workspace.masterSummary || t("workspace.summaryEmpty") : t("workspace.selectForSummary")}
        </p>
      </section>

      <section className={`${summaryClass} grid gap-3`} aria-labelledby="todo-suggestions-title">
        <h2 id="todo-suggestions-title" className={headingClass}>
          <SparklesIcon className="size-[18px] shrink-0 text-[var(--accent)]" /> {t("todo.suggestions")}
        </h2>
        {loading && <p role="status" className="text-xs text-[var(--muted)]">{t("loading")}</p>}
        {!loading && suggestions.length === 0 && (
          <p className="text-xs text-[var(--muted)]">{t(workspace ? "todo.suggestionsEmpty" : "workspace.selectForSuggestions")}</p>
        )}
        {suggestions.length > 0 && (
          <div className="grid gap-3 [@container(min-width:600px)]:grid-cols-2">
            {suggestions.map((suggestion) => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} disabled={busy} onReview={onReview} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
