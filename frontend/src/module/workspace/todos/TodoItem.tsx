import { CheckIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import type { TodoItemDto, UpdateTodoDto } from "../../../api/workspace/todos/todo.dto";
import { TodoEditorForm } from "./TodoEditorForm";
import { TodoPriorityBadge } from "./TodoPriorityBadge";
import { t } from "../../../i18n/vi/i18n3";

interface TodoItemProp {
  todo: TodoItemDto;
  busy: boolean;
  onDelete: (id: number) => void;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, input: UpdateTodoDto) => Promise<boolean>;
}

export default function TodoItem({ todo, busy, onDelete, onToggle, onEdit }: TodoItemProp) {
  const [editing, setEditing] = useState(false);
  const completedSteps = todo.subtasks.filter((step) => step.isDone).length;

  return (
    <li className="grid gap-3 rounded-xl border border-[var(--border)] bg-[var(--panel-dark)] p-3">
      <div className="flex items-start gap-2">
        <label className="relative mt-0.5 grid h-5 w-5 shrink-0 place-items-center">
          <input
            className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0"
            type="checkbox"
            checked={todo.completed}
            disabled={busy}
            onChange={() => onToggle(todo.id, !todo.completed)}
            aria-label={t(todo.completed ? "todo.markIncomplete" : "todo.markComplete", { title: todo.title })}
          />
          <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] border border-[var(--muted-strong)] text-transparent peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent)] peer-checked:text-[var(--accent-text)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent)]" aria-hidden="true">
            <CheckIcon className="size-3 stroke-2" />
          </span>
        </label>

        <div className="min-w-0 flex-1">
          <p className={`break-words text-sm font-medium ${todo.completed ? "text-[var(--muted)] line-through" : "text-[var(--text)]"}`}>
            {todo.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            <span className="inline-flex rounded-full bg-[var(--panel-soft)] px-2 py-0.5 text-[11px] leading-[14px] text-[var(--muted)]">
              {t(todo.suggestionStatus === "accepted" ? "todo.accepted" : "todo.manual")}
            </span>
            <TodoPriorityBadge score={todo.priorityScore} />
          </div>
        </div>

        <button
          className="grid size-[30px] shrink-0 place-items-center rounded-md text-[var(--muted)] hover:bg-[var(--panel-raised)] disabled:opacity-50"
          type="button"
          disabled={busy}
          aria-label={t("todo.edit")}
          aria-expanded={editing}
          onClick={() => setEditing((open) => !open)}
        >
          <PencilSquareIcon className="size-[18px]" />
        </button>
        <button
          className="grid size-[30px] shrink-0 place-items-center rounded-md text-[var(--muted)] hover:bg-[var(--error-bg)] hover:text-[var(--error)] disabled:opacity-50"
          type="button"
          disabled={busy}
          onClick={() => onDelete(todo.id)}
          aria-label={t("todo.deleteTodo", { title: todo.title })}
          title={t("todo.delete")}
        >
          <TrashIcon className="size-[18px]" />
        </button>
      </div>

      {todo.subtasks.length > 0 && (
        <div className="grid gap-1 border-l border-[var(--border)] pl-3">
          <p className="text-[11px] text-[var(--muted)]">
            {t("todo.subtaskProgress", { completed: completedSteps, total: todo.subtasks.length })}
          </p>
          <ul aria-label={t("todo.subtasks")} className="grid gap-1">
            {todo.subtasks.map((step, index) => (
              <li key={index}>
                <label className="flex min-h-7 cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-0.5 hover:bg-[var(--panel-soft)] has-[:disabled]:cursor-wait">
                  <span className={`min-w-0 break-words text-xs ${step.isDone ? "text-[var(--muted-strong)] line-through" : "text-[var(--text)]"}`}>
                    {step.title}
                  </span>
                  <input
                    type="checkbox"
                    className="size-4 shrink-0 accent-[var(--accent)]"
                    checked={step.isDone}
                    disabled={busy || editing}
                    aria-label={t(step.isDone ? "todo.markIncomplete" : "todo.markComplete", { title: step.title })}
                    onChange={(event) => {
                      const isDone = event.currentTarget.checked;
                      const subtasks = todo.subtasks.map((item, itemIndex) => itemIndex === index ? { ...item, isDone } : item);
                      void onEdit(todo.id, { subtasks });
                    }}
                  />
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {editing && <TodoEditorForm todo={todo} busy={busy} onSave={(input) => onEdit(todo.id, input)} onCancel={() => setEditing(false)} />}
    </li>
  );
}
