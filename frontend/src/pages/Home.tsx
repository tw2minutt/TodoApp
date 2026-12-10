import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { useAuth } from "../components/hooks/useAuth";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../services/todoAPI";
import { t } from "../i18n/vi/i18n3";
import type { Todo } from "../types/todo";

type TodoFilter = "all" | "active" | "completed";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { logout, token, user } = useAuth();

  useEffect(() => {
    if (!token) {
      setError(t("todo.sessionExpired"));
      setLoading(false);
      return;
    }

    getTodos(token)
      .then(setTodos)
      .catch((requestError: unknown) => {
        setError(requestError instanceof Error ? requestError.message : t("todo.loadError"));
      })
      .finally(() => setLoading(false));
  }, [token]);

  const handleAdd = async (title: string) => {
    if (!token) {
      setError(t("todo.sessionExpired"));
      return;
    }

    try {
      await createTodo(title, token);
      setTodos(await getTodos(token));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : t("todo.addError"));
    }
  };

  const handleDelete = async (id: number) => {
    if (!token) {
      setError(t("todo.sessionExpired"));
      return;
    }

    try {
      await deleteTodo(String(id), token);
      setTodos(await getTodos(token));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : t("todo.deleteError"));
    }
  };

  const handleToggle = async (id: number, completed: boolean) => {
    if (!token) {
      setError(t("todo.sessionExpired"));
      return;
    }

    try {
      const updatedTodo = await updateTodo(id, completed, token);
      setTodos((current) => current.map((todo) => todo.id === id ? updatedTodo : todo));
      setError("");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : t("todo.updateError"));
    }
  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const remainingCount = todos.length - completedCount;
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
  const displayName = user?.username || user?.email || t("dashboard.defaultName");

  return (
    <main className="grid min-h-screen grid-cols-[76px_minmax(0,1fr)] bg-[var(--bg)] font-sans text-[var(--text)] max-[640px]:grid-cols-1">
      <aside
        className="sticky top-0 flex h-screen flex-col items-center gap-5 border-r border-[var(--border)] bg-[var(--panel)] px-2.5 py-5 max-[640px]:static max-[640px]:h-auto max-[640px]:flex-row max-[640px]:justify-between max-[640px]:border-r-0 max-[640px]:border-b max-[640px]:px-3.5 max-[640px]:py-[9px]"
        aria-label={t("dashboard.navLabel")}
      >
        <a
          className="grid h-12 w-12 place-items-center rounded-lg border border-[var(--border)] bg-[var(--accent)] text-2xl text-[var(--accent-text)]"
          href="/"
          aria-label={t("homeLabel")}
        >
          <span aria-hidden="true">✦</span>
        </a>
        <nav className="flex justify-center w-full max-[640px]:w-auto" aria-label={t("dashboard.navLabel")}>
          <a
            className="grid min-h-12 w-12 place-items-center gap-[3px] rounded-lg border border-[var(--accent-border)] bg-[var(--accent-panel)] px-0.5 py-1.5 text-center text-[10px] text-[var(--accent)] max-[640px]:flex max-[640px]:min-h-[42px] max-[640px]:w-auto max-[640px]:flex-row max-[640px]:gap-[7px] max-[640px]:px-3 max-[640px]:py-0"
            href="/"
            aria-current="page"
            title={t("dashboard.todoMode")}
          >
            <span className="text-xl" aria-hidden="true">☷</span>
            <span>{t("dashboard.todoMode")}</span>
          </a>
        </nav>
        <span
          className="mt-auto grid h-12 w-12 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel-soft)] text-sm text-[var(--accent)] max-[640px]:m-0 max-[640px]:min-h-[38px] max-[640px]:w-[38px]"
          title={displayName}
          aria-label={displayName}
        >
          {displayName.slice(0, 1).toUpperCase()}
        </span>
      </aside>

      <div className="min-w-0">
        <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--panel-dark)] px-6 py-3 max-[640px]:min-h-[66px] max-[640px]:px-[15px]">
          <div>
            <span className="text-[10px] font-semibold tracking-[1px] text-[var(--accent-muted)]">
              {t("dashboard.workspaceLabel")}
            </span>
            <h1 className="mt-1 text-[17px] font-semibold">{t("dashboard.workspaceTitle")}</h1>
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--muted)] max-[640px]:gap-2 max-[640px]:text-[11px]">
            <span className="max-[640px]:max-w-[120px] max-[640px]:truncate">{displayName}</span>
            <button
              className="rounded-md border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-[var(--text)] hover:border-[var(--accent)]"
              onClick={logout}
            >
              {t("dashboard.logout")}
            </button>
          </div>
        </header>

        <div className="grid grid-cols-[minmax(0,1fr)_minmax(340px,400px)] items-start gap-5 p-6 max-[1020px]:grid-cols-1 max-[640px]:gap-3 max-[640px]:p-3.5">
          <section
            className="flex flex-col gap-[18px] px-2 py-8 max-[1020px]:p-2 max-[640px]:gap-[13px] max-[640px]:px-0.5 max-[640px]:py-2"
            aria-labelledby="overview-title"
          >
            <div>
              <span className="text-[10px] font-semibold tracking-[1px] text-[var(--accent-muted)]">
                {t("dashboard.overviewLabel")}
              </span>
              <h2 id="overview-title" className="mb-1.5 mt-2.5 text-[25px] font-semibold max-[640px]:text-[21px]">
                {t("dashboard.greeting", { name: displayName })}
              </h2>
              <p className="m-0 max-w-[440px] text-[13px] leading-relaxed text-[var(--muted)]">
                {t("dashboard.subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 max-[640px]:gap-[7px] max-[360px]:grid-cols-2">
              <article className="grid min-h-[118px] content-start gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] p-3.5 max-[640px]:min-h-[100px] max-[640px]:gap-1.5 max-[640px]:p-2.5">
                <span className="text-lg text-[var(--accent)]" aria-hidden="true">◷</span>
                <span className="text-[11px] text-[var(--muted)] max-[640px]:text-[10px]">
                  {t("dashboard.remainingLabel")}
                </span>
                <strong className="text-[22px] font-semibold max-[640px]:text-[19px]">
                  {remainingCount}
                </strong>
              </article>
              <article className="grid min-h-[118px] content-start gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] p-3.5 max-[640px]:min-h-[100px] max-[640px]:gap-1.5 max-[640px]:p-2.5">
                <span className="text-lg text-[var(--success)]" aria-hidden="true">✓</span>
                <span className="text-[11px] text-[var(--muted)] max-[640px]:text-[10px]">
                  {t("dashboard.completedLabel")}
                </span>
                <strong className="text-[22px] font-semibold max-[640px]:text-[19px]">
                  {completedCount}
                </strong>
              </article>
              <article className="grid min-h-[118px] content-start gap-2 rounded-[9px] border border-[var(--border)] bg-[var(--panel)] p-3.5 max-[640px]:min-h-[100px] max-[640px]:gap-1.5 max-[640px]:p-2.5 max-[360px]:col-span-2">
                <span className="text-lg text-[var(--accent)]" aria-hidden="true">▤</span>
                <span className="text-[11px] text-[var(--muted)] max-[640px]:text-[10px]">
                  {t("dashboard.totalLabel")}
                </span>
                <strong className="text-[22px] font-semibold max-[640px]:text-[19px]">
                  {todos.length}
                </strong>
              </article>
            </div>

            <section className="rounded-[9px] border border-[var(--border)] bg-[var(--panel)] p-[15px]">
              <div className="mb-2.5 flex justify-between gap-2 text-[11px] text-[var(--muted)]">
                <span>{t("dashboard.progressLabel")}</span>
                <span>{t("dashboard.progressCount", {
                  completed: completedCount,
                  total: todos.length,
                })}</span>
              </div>
              <progress
                className="h-1.5 w-full accent-[var(--accent)]"
                aria-label={t("dashboard.progressLabel")}
                max={100}
                value={completionPercent}
              />
            </section>
          </section>

          <section
            className="min-w-0 rounded-[10px] border border-[var(--border)] bg-[var(--panel-dark)] p-[18px] max-[640px]:px-3 max-[640px]:py-3.5"
            aria-label={t("dashboard.listTitle")}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-semibold tracking-[1px] text-[var(--accent-muted)]">
                  {t("dashboard.todoMode")}
                </span>
                <h2 className="mb-0 mt-1 text-[17px] font-semibold">
                  {t("dashboard.listTitle")}
                </h2>
              </div>
              <span className="whitespace-nowrap rounded-full bg-[var(--panel-raised)] px-2 py-1 text-[11px] text-[var(--accent)]">
                {t("todo.tasksCount", { count: todos.length })}
              </span>
            </div>

            <TodoForm onAdd={handleAdd} />
            {error && <p className="my-2.5 text-xs text-[var(--error)]" role="alert">{error}</p>}

            <div
              className="my-3.5 flex gap-[5px] overflow-x-auto"
              role="group"
              aria-label={t("dashboard.filterLabel")}
            >
              {filters.map((item) => (
                <button
                  key={item.id}
                  className={`whitespace-nowrap rounded-full border px-2.5 py-[7px] text-[11px] ${
                    filter === item.id
                      ? "border-[var(--accent-border)] bg-[var(--accent)] text-[var(--accent-text)]"
                      : "border-transparent text-[var(--muted)] hover:bg-[var(--panel)]"
                  }`}
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {loading ? (
              <p className="px-2 py-6 text-center text-xs text-[var(--muted)]" role="status">
                {t("todo.loading")}
              </p>
            ) : visibleTodos.length ? (
              <TodoList todos={visibleTodos} onDelete={handleDelete} onToggle={handleToggle} />
            ) : (
              <p className="px-2 py-6 text-center text-xs text-[var(--muted)]">
                {filter === "all" ? t("todo.empty") : t("todo.noFilteredTasks")}
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
