import { useEffect, useMemo, useState } from "react";
import { t } from "../../../../i18n/vi/i18n3";
import type { ReviewAction } from "../../../../types/domain";
import type { CreateTodoDto, TodoItemDto, UpdateTodoDto } from "../../../../api/workspace/todos/todo.dto";
import { createWorkspaceTodo, deleteWorkspaceTodo, getWorkspaceTodos, reviewWorkspaceTodo, updateWorkspaceTodo } from "../../../../api/workspace/todos/todos.api";

interface TodoScope {
  token: string | null;
  workspaceId: number | null;
}

interface TodoState {
  scope: TodoScope;
  todos: TodoItemDto[];
  suggestions: TodoItemDto[];
  loading: boolean;
  busy: boolean;
  error: string;
}

function initialState(scope: TodoScope, loading: boolean): TodoState {
  return { scope, todos: [], suggestions: [], loading, busy: false, error: "" };
}

export function useWorkspaceTodos(token: string | null, workspaceId: number | null, enabled: boolean) {
  const scope = useMemo(() => ({ token, workspaceId }), [token, workspaceId]);
  const [state, setState] = useState(() => initialState(scope, enabled));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    const empty = initialState(scope, Boolean(enabled && scope.token));
    setState(empty);
    if (enabled && scope.token) {
      Promise.all([
        getWorkspaceTodos(scope.token, scope.workspaceId, abort.signal),
        scope.workspaceId === null ? [] : getWorkspaceTodos(scope.token, scope.workspaceId, abort.signal, true),
      ]).then(([todos, suggestions]) => {
        if (!abort.signal.aborted) setState({ ...empty, todos, suggestions, loading: false });
      }).catch(() => {
        if (!abort.signal.aborted) setState({ ...empty, loading: false, error: t("todo.loadError") });
      });
    }
    return () => abort.abort();
  }, [scope, enabled, attempt]);

  const visible = state.scope === scope ? state : initialState(scope, enabled);

  const mutate = async (
    request: (accessToken: string) => Promise<TodoItemDto>,
    apply: (current: TodoState, item: TodoItemDto) => Partial<TodoState>,
    errorMessage: string,
  ) => {
    if (!scope.token || !enabled || visible.loading || visible.busy) return false;
    const setCurrent = (update: (current: TodoState) => Partial<TodoState>) => {
      setState((current) => current.scope === scope ? { ...current, ...update(current) } : current);
    };
    setCurrent(() => ({ busy: true, error: "" }));
    try {
      const item = await request(scope.token);
      setCurrent((current) => apply(current, item));
      return true;
    } catch {
      setCurrent(() => ({ error: errorMessage }));
      return false;
    } finally {
      setCurrent(() => ({ busy: false }));
    }
  };

  return {
    ...visible,
    refresh: () => setAttempt((value) => value + 1),
    add: (input: CreateTodoDto) => mutate(
      (accessToken) => createWorkspaceTodo(accessToken, { ...input, workspaceId: workspaceId ?? undefined }),
      (current, item) => ({ todos: [item, ...current.todos] }),
      t("todo.addError"),
    ),
    update: (id: number, input: UpdateTodoDto) => mutate(
      (accessToken) => updateWorkspaceTodo(accessToken, id, input),
      (current, item) => ({ todos: current.todos.map((todo) => todo.id === id ? item : todo) }),
      t("todo.updateError"),
    ),
    remove: (id: number) => mutate(
      (accessToken) => deleteWorkspaceTodo(accessToken, id),
      (current) => ({ todos: current.todos.filter((todo) => todo.id !== id) }),
      t("todo.deleteError"),
    ),
    review: (id: number, action: ReviewAction) => mutate(
      (accessToken) => reviewWorkspaceTodo(accessToken, id, { action }),
      (current, item) => ({
        suggestions: current.suggestions.filter((todo) => todo.id !== id),
        todos: action === "accept" ? [item, ...current.todos].sort((a, b) => b.id - a.id) : current.todos,
      }),
      t("todo.reviewError"),
    ),
  };
}
