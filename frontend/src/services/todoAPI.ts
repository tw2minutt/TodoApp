import type { Todo } from "../types/todo";

const API_URL = "http://localhost:3001/api/todos";

async function readResponse<T>(response: Response): Promise<T> {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || data.message || "Todo request failed");
    }

    return data as T;
}

export async function getTodos(token: string): Promise<Todo[]> {
    const response = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const todos = await readResponse<Todo[]>(response);
    if (!Array.isArray(todos)) {
        throw new Error("Todo list response is not a list");
    }

    return todos;
}

export async function createTodo(title: string, token: string): Promise<Todo> {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
    });

    return readResponse<Todo>(response);
}

export async function updateTodo(
    id: number,
    completed: boolean,
    token: string
): Promise<Todo> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed }),
    });

    return readResponse<Todo>(response);
}

export async function deleteTodo(id: string, token: string): Promise<Todo> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return readResponse<Todo>(response);
}
