import TodoItem from "./TodoItem";
import type { TodoItemDto, UpdateTodoDto } from "../../../api/workspace/todos/todo.dto";

interface TodoListProps {
  todos: TodoItemDto[];
  busy: boolean;
  onDelete: (id: number) => void;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (id: number, input: UpdateTodoDto) => Promise<boolean>;
}

export default function TodoList({
  todos,
  busy,
  onDelete,
  onToggle,
  onEdit,
}: TodoListProps) {
  return (
    <ul className="m-0 grid list-none gap-[7px] p-0">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          busy={busy}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}
