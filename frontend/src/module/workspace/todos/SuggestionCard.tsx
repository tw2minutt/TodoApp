import { t } from "../../../i18n/vi/i18n3";
import { controlClass, headingClass, primaryClass } from "../../../styles/workspaceClasses";
import type { ReviewAction } from "../../../types/domain";
import type { TodoItemDto } from "../../../api/workspace/todos/todo.dto";
import { TodoPriorityBadge } from "./TodoPriorityBadge";

export function SuggestionCard({ suggestion, disabled, onReview }: {
  suggestion: TodoItemDto;
  disabled: boolean;
  onReview: (id: number, action: ReviewAction) => void;
}) {
  return (
    <article className="flex min-w-0 flex-col gap-2 rounded-xl border border-dashed border-[var(--accent)] bg-[var(--panel)] p-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className={headingClass}>{suggestion.title}</h3>
        <TodoPriorityBadge score={suggestion.priorityScore} />
      </div>
      {suggestion.aiSuggestions?.rationale && <p className="text-xs text-[var(--muted)]">{suggestion.aiSuggestions.rationale}</p>}
      {suggestion.aiSuggestions?.tips && <p className="text-xs text-[var(--muted)]">{suggestion.aiSuggestions.tips}</p>}
      {suggestion.subtasks.length > 0 && (
        <ul className="list-disc space-y-1 pl-4 text-xs">
          {suggestion.subtasks.map((step, index) => (
            <li key={index}>{step.title}</li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex justify-end gap-1">
        <button type="button" className={`${controlClass} bg-[var(--panel-dark)]`} disabled={disabled}
          onClick={() => onReview(suggestion.id, "reject")}>{t("todo.reject")}</button>
        <button type="button" className={primaryClass} disabled={disabled}
          onClick={() => onReview(suggestion.id, "accept")}>{t("todo.accept")}</button>
      </div>
    </article>
  );
}
