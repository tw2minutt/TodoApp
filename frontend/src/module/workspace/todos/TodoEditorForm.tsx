import { useState, type FormEvent } from "react";
import { controlClass, inputClass, primaryClass } from "../../../styles/workspaceClasses";
import { t } from "../../../i18n/vi/i18n3";
import type { CreateTodoDto, SubtaskDto, TodoItemDto } from "../../../api/workspace/todos/todo.dto";
import { getTodoPriority, todoPriorities, type TodoPriority } from "./todoPriority";

export function TodoEditorForm({ todo, busy, onSave, onCancel }: {
  todo?: TodoItemDto;
  busy: boolean;
  onSave: (input: CreateTodoDto) => Promise<boolean>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(todo?.title ?? "");
  const initialPriority = getTodoPriority(todo?.priorityScore ?? 50);
  const [priority, setPriority] = useState(initialPriority);
  const [subtasks, setSubtasks] = useState(() => (todo?.subtasks ?? []).map(({ title, isDone }, key) => ({
    key,
    title,
    isDone,
  })));
  const [nextKey, setNextKey] = useState(subtasks.length);
  const [error, setError] = useState("");
  const fieldClass = `${inputClass} w-full bg-[var(--panel)] py-1`;

  const updateSubtask = (key: number, change: Partial<SubtaskDto>) => {
    setSubtasks((items) => items.map((task) => task.key === key ? { ...task, ...change } : task));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) {
      return;
    }

    const trimmedTitle = title.trim();
    const subtasksToSave = subtasks.map((task) => ({
      title: task.title.trim(),
      isDone: task.isDone,
    }));
    if (!trimmedTitle || subtasksToSave.some((task) => !task.title)) {
      setError(t("todo.requiredTitles"));
      return;
    }
    const priorityScore = todo && priority === initialPriority ? todo.priorityScore : todoPriorities[priority].score;

    setError("");
    const saved = await onSave({
      title: trimmedTitle,
      priorityScore,
      subtasks: subtasksToSave,
    });
    if (!saved) {
      setError(t(todo ? "todo.updateError" : "todo.addError"));
      return;
    }

    onCancel();
  };

  return (
    <form className="grid gap-3 text-sm" onSubmit={submit}>
      <fieldset className="grid gap-2 disabled:opacity-70" disabled={busy}>
        <label className="grid gap-1">
          {t("todo.title")}
          <input name="title" className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={250} autoFocus />
        </label>
        <label className="grid gap-1">
          {t("todo.priority")}
          <select name="priority" className={fieldClass} value={priority} onChange={(event) => setPriority(event.target.value as TodoPriority)}>
            {Object.entries(todoPriorities).map(([value, { label }]) => <option key={value} value={value}>{t(label)}</option>)}
          </select>
        </label>
        {subtasks.length > 0 && <h4 className="font-semibold">{t("todo.subtasks")}</h4>}
        {subtasks.map((task, index) => (
          <div key={task.key} className="grid gap-2 rounded-lg border border-[var(--border)] p-2">
            <label className="grid gap-1">
              {t("todo.subtaskNumber", { number: index + 1 })}
              <input
                className={fieldClass}
                value={task.title}
                onChange={(event) => updateSubtask(task.key, { title: event.target.value })}
                required
                maxLength={250}
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="flex items-center gap-1 py-1">
                <input type="checkbox" checked={task.isDone} onChange={(event) => updateSubtask(task.key, { isDone: event.target.checked })} />
                {t("todo.completed")}
              </label>
              <button type="button" className={controlClass} onClick={() => setSubtasks((items) => items.filter((item) => item.key !== task.key))}>
                {t("todo.delete")}
              </button>
            </div>
          </div>
        ))}
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className={controlClass} disabled={subtasks.length >= 100} onClick={() => {
            setSubtasks((items) => [...items, { key: nextKey, title: "", isDone: false }]);
            setNextKey((key) => key + 1);
          }}>{t("todo.addSubtask")}</button>
          <button type="button" className={controlClass} onClick={onCancel}>{t("common.cancel")}</button>
          <button type="submit" className={primaryClass}>{t(todo ? "common.save" : "todo.addButton")}</button>
        </div>
      </fieldset>
      {error && <p role="alert" className="text-xs text-[var(--error)]">{error}</p>}
    </form>
  );
}
