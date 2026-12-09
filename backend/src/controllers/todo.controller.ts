import { Request, Response } from "express";
import * as todoService from "../services/todo.service";

export const getTodos = async (
  req: Request,
  res: Response
) => {
  
  try {
    const userId = req.user!.id; 
    const todos = await todoService.getTodos(userId);

    res.json(todos);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get todos",
    });
  }
};

export const createTodos = async (
  req: Request,
  res: Response
) => {
  try {
    const { title } = req.body;
    const userId = req.user!.id;
    if(!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "Title is required and must be a string" });
    }
    const todo = await todoService.createTodo(title.trim(), userId);

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({
      message: "Create Todo failed",
    });
  }
};

export const updateTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const { completed } = req.body;
    const userId = req.user!.id;

    if(!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    if(typeof completed !== "boolean") {
      return res.status(400).json({ message: "Completed must be a boolean" });
    }

    const todo = await todoService.updateTodo(id, completed, userId);
    if(!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(500).json({
      message: "Update Todo failed",
    });
  }
}

export const deleteTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);
    const userId = req.user!.id;
    if (!id || !Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const todo = await todoService.deleteTodo(id, userId);
    if(!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.json(todo);
  } catch (error) {
    res.status(500).json({
      message: "Delete Todo failed",
    });
  }
};
