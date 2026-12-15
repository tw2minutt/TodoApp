import { ClipboardDocumentListIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import { controlClass, filterClass } from "../../../styles/workspaceClasses";
import { t } from "../../../i18n/vi/i18n3";
import type { CreateTodoDto, TodoItemDto, UpdateTodoDto } from "../../../api/workspace/todos/todo.dto";

type TodoFilter = "all" | "active" | "completed";

interface TodoPanelProps {
  open: boolean;
  todos: TodoItemDto[];
  loading: boolean;
  busy: boolean;
  onClose: () => void;
  onAdd: (input: CreateTodoDto) => Promise<boolean>;
  onDelete: (id: number) => void;
  onEdit: (id: number, input: UpdateTodoDto) => Promise<boolean>;
}

export function TodoPanel({ open, todos, loading, busy, onClose, onAdd, onDelete, onEdit }: TodoPanelProps) {
  const [filter, setFilter] = useState<TodoFilter>("all");
  const completedCount = todos.filter((todo) => todo.completed).length;
  const completionPercent = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0;
  const filters: { id: TodoFilter; label: string }[] = [
    { id: "all", label: t("todo.all") },
    { id: "active", label: t("todo.active") },
    { id: "completed", label: t("todo.completed") },
  ];
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <aside
      id="todo-right-panel"
      hidden={!open}
      aria-labelledby="todo-panel-title"
      className={`${open ? "flex motion-safe:animate-panel-enter" : "hidden"} w-full flex-none flex-col gap-3 border-t border-[var(--border)] bg-[var(--panel-dark)] p-4 lg:w-[400px] lg:border-l lg:border-t-0 xl:w-[420px]`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="todo-panel-title" className="flex items-center gap-2 font-heading text-xl/7 font-semibold tracking-[-0.2px]">
          <ClipboardDocumentListIcon className="size-5 shrink-0 text-[var(--accent)]" /> {t("todo.panelTitle")}
        </h2>
        <button className={`${controlClass} h-8 w-8 bg-[var(--panel)] !p-0`} type="button" aria-label={t("todo.closePanel")}
          onClick={onClose}>
          <XMarkIcon className="size-[18px] shrink-0" />
        </button>
      </div>

      <section className="grid gap-1 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-3">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-medium">
          <label htmlFor="todo-progress">{t("dashboard.progressLabel")}</label>
          <span className="font-telemetry tabular-nums text-[var(--accent)]">
            {t("dashboard.progressCount", { completed: completedCount, total: todos.length })}
          </span>
        </div>
        <progress
          id="todo-progress"
          className="block h-1.5 w-full appearance-none overflow-hidden rounded-full border-0 bg-panel-highest [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-[var(--accent)] [&::-webkit-progress-bar]:bg-panel-highest [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-[var(--accent)]"
          max={100}
          value={completionPercent}
        />
      </section>

      <TodoForm onAdd={onAdd} disabled={busy} />

      <div className="flex items-center gap-1 overflow-x-auto pb-1" role="group" aria-label={t("dashboard.filterLabel")}>
        {filters.map((item) => (
          <button key={item.id} className={filterClass} type="button"
            onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>
            {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-3 text-center text-xs text-[var(--muted)]" role="status">{t("todo.loading")}</p>
      ) : visibleTodos.length ? (
        <TodoList
          todos={visibleTodos}
          busy={busy}
          onDelete={onDelete}
          onToggle={(id, completed) => { void onEdit(id, { completed }); }}
          onEdit={onEdit}
        />
      ) : (
        <p className="py-3 text-center text-xs text-[var(--muted)]">
          {filter === "all" ? t("todo.empty") : t("todo.noFilteredTasks")}
        </p>
      )}
    </aside>
  );
}
