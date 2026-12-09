import { useEffect, useState } from "react";
import TodoList from "../components/TodoList";
import TodoForm from "../components/TodoForm";
import { useAuth } from "../components/hooks/useAuth";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../services/todoAPI";
import type { Todo } from "../types/todo";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { logout, token } = useAuth();

  useEffect(() => {
    if (!token) {
      setError("Login session is missing. Please log in again.");
      return;
    }

    getTodos(token)
      .then(setTodos)
      .catch((error: unknown) => {
        setError(error instanceof Error ? error.message : "Could not load todos.");
      });
  }, [token]);

  const handleAddTodo = async (title: string) => {
    if (!token) {
      setError("Login session is missing. Please log in again.");
      return;
    }

    try {
      await createTodo(title, token);
      setTodos(await getTodos(token));
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not create todo.");
    }
  };

  const handleDeleteTodo = async (id: number) => {
    if (!token) {
      setError("Login session is missing. Please log in again.");
      return;
    }

    try {
      await deleteTodo(id.toString(), token);
      setTodos(await getTodos(token));
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not delete todo.");
    }
  };

  const handleToggleTodo = async (id: number, completed: boolean) => {
    if (!token) {
      setError("Login session is missing. Please log in again.");
      return;
    }

    try {
      const updatedTodo = await updateTodo(id, completed, token);
      setTodos((currentTodos) =>
        currentTodos.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Could not update todo.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-4">
      <h1 className="text-2xl font-bold text-center text-gray-800">Todo App</h1>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Logout
      </button>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      <TodoForm onAdd={handleAddTodo} />
      <TodoList
        todos={todos}
        onDelete={handleDeleteTodo}
        onToggle={handleToggleTodo}
      />
    </div>
  );
}
