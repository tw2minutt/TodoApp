import type { Todo } from "../types/todo";
import { t } from "../i18n/vi/i18n3";

interface TodoItemProp {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number, completed: boolean) => void;
}

export default function TodoItem({ todo, onDelete, onToggle }: TodoItemProp) {
  return (
    <li className="flex min-h-[52px] items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--panel)] p-[9px]">
      <label className="relative grid h-5 w-5 shrink-0 place-items-center">
        <input
          className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, !todo.completed)}
          aria-label={t(todo.completed ? "todo.markIncomplete" : "todo.markComplete", { title: todo.title })}
        />
        <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] border border-[var(--muted-strong)] text-[11px] text-transparent peer-checked:border-[var(--accent)] peer-checked:bg-[var(--accent)] peer-checked:text-[var(--accent-text)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--accent)]" aria-hidden="true">✓</span>
      </label>
      <span className={`min-w-0 flex-1 break-words text-xs ${todo.completed ? "text-[var(--muted-strong)] line-through" : "text-[var(--text)]"}`}>
        {todo.title}
      </span>
      <button
        className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-md text-xl text-[var(--muted)] hover:bg-[var(--error-bg)] hover:text-[var(--error)]"
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={t("todo.deleteTodo", { title: todo.title })}
        title={t("todo.delete")}
      >
        <span aria-hidden="true">×</span>
      </button>
    </li>
  );
}
