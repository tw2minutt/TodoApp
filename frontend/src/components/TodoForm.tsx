import { useState } from "react";
import { t } from "../i18n/vi/i18n3";

interface TodoFormProps {
  onAdd: (title: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAdd(trimmedTitle);
    setTitle("");
  };

  return (
    <form className="flex items-center gap-[7px] rounded-lg border border-[var(--border)] bg-[var(--panel)] p-1 transition-colors focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--focus-ring)]" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo">{t("todo.addLabel")}</label>
      <span className="pl-1 text-[var(--accent)]" aria-hidden="true">＋</span>
      <input
        id="new-todo"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t("todo.addPlaceholder")}
        className="min-w-0 flex-1 border-0 bg-transparent px-[9px] py-2 text-xs text-[var(--text)] outline-none placeholder:text-[var(--muted-strong)] focus:ring-0"
        maxLength={255}
      />
      <button
        className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-md bg-[var(--accent)] px-[11px] text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--accent-hover)] disabled:cursor-wait disabled:opacity-70"
        type="submit"
      >
        <span aria-hidden="true">＋</span>
        <span>{t("todo.addButton")}</span>
      </button>
    </form>
  );
}
