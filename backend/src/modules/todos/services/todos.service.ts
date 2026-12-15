import { Injectable } from "@nestjs/common";
import {
  createTodo as createLegacyTodo,
  deleteTodo as deleteLegacyTodo,
  getTodos as getLegacyTodos,
  updateTodo as updateLegacyTodo,
} from "../repositories/legacy-todos.repository.js";

@Injectable()
export class TodosService {
  getTodos(userId: number) {
    return getLegacyTodos(userId);
  }

  createTodo(title: string, userId: number) {
    return createLegacyTodo(title, userId);
  }

  updateTodo(id: number, completed: boolean, userId: number) {
    return updateLegacyTodo(id, completed, userId);
  }

  deleteTodo(id: number, userId: number) {
    return deleteLegacyTodo(id, userId);
  }
}
