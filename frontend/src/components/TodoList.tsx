import TodoItem from "../components/TodoItem";
import { Todo } from "../types/todo";

interface TodoListProps {
  todos: Todo[];
  onDelete: (id: number) => void;
  onToggle: (id: number, completed: boolean) => void;
}

export default function TodoList({
  todos,
  onDelete,
  onToggle
}: TodoListProps) {
  return (
    <ul className="m-0 grid list-none gap-[7px] p-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
}
