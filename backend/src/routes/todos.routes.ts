import { Router } from "express";
import { getTodos, createTodos, updateTodo, deleteTodo } from "../controllers/todo.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.use(authMiddleware);

router.get("/", getTodos);
router.post("/", createTodos);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;