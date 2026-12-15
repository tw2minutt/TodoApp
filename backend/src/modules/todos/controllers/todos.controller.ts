import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { AuthGuard } from "../../../base/authorization/auth.guard.js";
import {
  CreateTodoRequestDto,
  TodoRouteParamsDto,
  UpdateTodoRequestDto,
} from "../dtos/todo.dto.js";
import { TodosService } from "../services/todos.service.js";

@Controller("api/todos")
@UseGuards(AuthGuard)
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  async getTodos(@Req() request: Request, @Res() response: Response) {
    try {
      const todos = await this.todosService.getTodos(request.user!.id);
      return response.status(HttpStatus.OK).json(todos);
    } catch {
      return response
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: "Failed to get todos" });
    }
  }

  @Post()
  async createTodo(
    @Body() body: CreateTodoRequestDto,
    @Req() request: Request,
    @Res() response: Response
  ) {
    try {
      const todo = await this.todosService.createTodo(body.title, request.user!.id);
      return response.status(HttpStatus.CREATED).json(todo);
    } catch {
      return response
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: "Create Todo failed" });
    }
  }

  @Patch(":id")
  async updateTodo(
    @Param() params: TodoRouteParamsDto,
    @Body() body: UpdateTodoRequestDto,
    @Req() request: Request,
    @Res() response: Response
  ) {
    try {
      const todo = await this.todosService.updateTodo(
        params.id,
        body.completed,
        request.user!.id
      );
      if (!todo) {
        return response.status(HttpStatus.NOT_FOUND).json({ message: "Todo not found" });
      }
      return response.status(HttpStatus.OK).json(todo);
    } catch {
      return response
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: "Update Todo failed" });
    }
  }

  @Delete(":id")
  async deleteTodo(
    @Param() params: TodoRouteParamsDto,
    @Req() request: Request,
    @Res() response: Response
  ) {
    try {
      const todo = await this.todosService.deleteTodo(params.id, request.user!.id);
      if (!todo) {
        return response.status(HttpStatus.NOT_FOUND).json({ message: "Todo not found" });
      }
      return response.status(HttpStatus.OK).json(todo);
    } catch {
      return response
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json({ message: "Delete Todo failed" });
    }
  }
}
