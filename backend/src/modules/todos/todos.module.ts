import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module.js";
import { TodosController } from "./controllers/todos.controller.js";
import { TodosService } from "./services/todos.service.js";
import { TodoSuggestionService } from "./services/todo-suggestion.service.js";
import { WorkspaceTodosController } from "./controllers/workspace-todos.controller.js";
import { WorkspaceTodosService } from "./services/workspace-todos.service.js";

@Module({
  imports: [AuthModule],
  controllers: [TodosController, WorkspaceTodosController],
  providers: [TodosService, WorkspaceTodosService, TodoSuggestionService],
  exports: [TodoSuggestionService],
})
export class TodosModule {}
