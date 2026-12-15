import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from "@nestjs/common";
import type { Request } from "express";
import { AuthGuard } from "../../../base/authorization/auth.guard.js";
import { CreateTodoDto, ReviewTodoDto, TodoFilterDto, TodoIdParamsDto, UpdateTodoDto } from "../dtos/todo.dto.js";
import { WorkspaceTodosService } from "../services/workspace-todos.service.js";

@Controller("api/v1/todos")
@UseGuards(AuthGuard)
export class WorkspaceTodosController {
  constructor(private readonly todos: WorkspaceTodosService) {}

  @Get()
  list(@Req() request: Request, @Query() filter: TodoFilterDto) {
    return this.todos.list(request.user!.id, filter);
  }

  @Post()
  create(@Req() request: Request, @Body() body: CreateTodoDto) {
    return this.todos.create(request.user!.id, body);
  }

  @Patch(":todoId")
  update(@Req() request: Request, @Param() { todoId }: TodoIdParamsDto, @Body() body: UpdateTodoDto) {
    return this.todos.update(request.user!.id, todoId, body);
  }

  @Delete(":todoId")
  delete(@Req() request: Request, @Param() { todoId }: TodoIdParamsDto) {
    return this.todos.delete(request.user!.id, todoId);
  }

  @Patch(":todoId/review")
  review(@Req() request: Request, @Param() { todoId }: TodoIdParamsDto, @Body() body: ReviewTodoDto) {
    return this.todos.review(request.user!.id, todoId, body);
  }
}
