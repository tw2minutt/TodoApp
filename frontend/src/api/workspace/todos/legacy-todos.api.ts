import type { Todo } from "./legacy-todos.dto";
import { apiRequest } from "../../Fetcher";

export function getTodos(token: string): Promise<Todo[]> {
  return apiRequest<Todo[]>("/todos", { token });
}

export function createTodo(title: string, token: string): Promise<Todo> {
  return apiRequest<Todo>("/todos", {
    method: "POST",
    token,
    body: { title },
  });
}

export function updateTodo(
  id: number,
  completed: boolean,
  token: string
): Promise<Todo> {
  return apiRequest<Todo>(`/todos/${id}`, {
    method: "PATCH",
    token,
    body: { completed },
  });
}

export function deleteTodo(id: string, token: string): Promise<Todo> {
  return apiRequest<Todo>(`/todos/${id}`, {
    method: "DELETE",
    token,
  });
}
