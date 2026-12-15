import { apiRequest, getAllPages } from "../../Fetcher";
import type { CreateTodoDto, TodoItemDto, ReviewTodoDto, UpdateTodoDto } from "./todo.dto";

const todosPath = "/v1/todos";

export function getWorkspaceTodos(token: string, workspaceId: number | null, signal?: AbortSignal, pending = false) {
  return getAllPages<TodoItemDto>(todosPath, {
    workspaceId,
    unassigned: workspaceId === null ? true : undefined,
    suggestionStatus: pending ? "pending_review" : undefined,
  }, { token, signal });
}

export const createWorkspaceTodo = (token: string, body: CreateTodoDto) =>
  apiRequest<TodoItemDto>(todosPath, { method: "POST", token, body });

export const updateWorkspaceTodo = (token: string, id: number, body: UpdateTodoDto) =>
  apiRequest<TodoItemDto>(`${todosPath}/${id}`, { method: "PATCH", token, body });

export const deleteWorkspaceTodo = (token: string, id: number) =>
  apiRequest<TodoItemDto>(`${todosPath}/${id}`, { method: "DELETE", token });

export const reviewWorkspaceTodo = (token: string, id: number, body: ReviewTodoDto) =>
  apiRequest<TodoItemDto>(`${todosPath}/${id}/review`, { method: "PATCH", token, body });
