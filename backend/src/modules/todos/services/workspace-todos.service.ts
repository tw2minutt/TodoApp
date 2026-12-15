import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { createPageMeta, getOffset } from "../../../base/api/query/pagination.js";
import { pool } from "../../../base/db/database.js";
import type { CreateTodoDto, ReviewTodoDto, TodoFilterDto, UpdateTodoDto } from "../dtos/todo.dto.js";
import type { TodoItemEntity } from "../interfaces/todo.types.js";

export const todoColumns = `id, user_id AS "userId", workspace_id AS "workspaceId",
  title, COALESCE(completed, FALSE) AS completed, priority_score AS "priorityScore",
  COALESCE((
    SELECT jsonb_agg(jsonb_build_object('title', step.data->'title', 'isDone', step.data->'isDone') ORDER BY step.position)
    FROM jsonb_array_elements(subtasks) WITH ORDINALITY AS step(data, position)
  ), '[]'::jsonb) AS subtasks,
  ai_suggestions AS "aiSuggestions", suggestion_status AS "suggestionStatus",
  ai_generated_at AS "aiGeneratedAt", created_at AS "createdAt", updated_at AS "updatedAt"`;

export function normalizeTodoTitle(title: string) {
  return title.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
}

@Injectable()
export class WorkspaceTodosService {
  async list(userId: number, filter: TodoFilterDto) {
    if (filter.workspaceId && filter.unassigned) {
      throw new BadRequestException("Choose a workspace or unassigned tasks");
    }
    if (filter.workspaceId) {
      const workspace = await pool.query("SELECT id FROM workspace_contexts WHERE id = $1 AND user_id = $2", [filter.workspaceId, userId]);
      if (!workspace.rowCount) throw new NotFoundException("Workspace not found");
    }
    const where = `user_id = $1 AND ($2::integer IS NULL OR workspace_id = $2)
      AND (NOT $3::boolean OR workspace_id IS NULL)
      AND ($4::boolean IS NULL OR COALESCE(completed, FALSE) = $4)
      AND ($5::text IS NULL OR STRPOS(LOWER(title), LOWER($5)) > 0)
      AND CASE WHEN $6::text IS NULL THEN suggestion_status IN ('manual', 'accepted')
        ELSE suggestion_status = $6 END`;
    const values = [userId, filter.workspaceId ?? null, filter.unassigned ?? false,
      filter.completed ?? null, filter.search ?? null, filter.suggestionStatus ?? null];
    const [items, count] = await Promise.all([
      pool.query<TodoItemEntity>(`SELECT ${todoColumns} FROM todos WHERE ${where}
        ORDER BY id DESC LIMIT $7 OFFSET $8`, [...values, filter.limit, getOffset(filter)]),
      pool.query<{ count: string }>(`SELECT COUNT(*) FROM todos WHERE ${where}`, values),
    ]);
    return { items: items.rows, meta: createPageMeta(filter, Number(count.rows[0]?.count ?? 0)) };
  }

  async create(userId: number, input: CreateTodoDto) {
    const result = await pool.query<TodoItemEntity>(`
      INSERT INTO todos (user_id, workspace_id, title, normalized_title, priority_score, subtasks)
      SELECT $1, $2, $3, $4, $5, $6::jsonb
      WHERE $2::integer IS NULL OR EXISTS (SELECT 1 FROM workspace_contexts WHERE id = $2 AND user_id = $1)
      RETURNING ${todoColumns}
    `, [userId, input.workspaceId ?? null, input.title, normalizeTodoTitle(input.title),
      input.priorityScore ?? 50, JSON.stringify(input.subtasks ?? [])]);
    if (!result.rows[0]) throw new NotFoundException("Workspace not found");
    return result.rows[0];
  }

  async update(userId: number, id: number, input: UpdateTodoDto) {
    if (Object.values(input).every((value) => value == null)) {
      throw new BadRequestException("At least one field is required");
    }
    const result = await pool.query<TodoItemEntity>(`
      UPDATE todos SET title = COALESCE($3, title), normalized_title = COALESCE($4, normalized_title),
        completed = COALESCE($5, completed), priority_score = COALESCE($6, priority_score),
        subtasks = COALESCE($7::jsonb, subtasks), updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND id = $2 RETURNING ${todoColumns}
    `, [userId, id, input.title, input.title ? normalizeTodoTitle(input.title) : null,
      input.completed, input.priorityScore, input.subtasks ? JSON.stringify(input.subtasks) : null]);
    if (!result.rows[0]) throw new NotFoundException("Todo not found");
    return result.rows[0];
  }

  async delete(userId: number, id: number) {
    const result = await pool.query<TodoItemEntity>(`DELETE FROM todos WHERE user_id = $1 AND id = $2 RETURNING ${todoColumns}`, [userId, id]);
    if (!result.rows[0]) throw new NotFoundException("Todo not found");
    return result.rows[0];
  }

  async review(userId: number, id: number, { action }: ReviewTodoDto) {
    const status = action === "accept" ? "accepted" : "rejected";
    const result = await pool.query<TodoItemEntity>(`
      UPDATE todos SET suggestion_status = $3, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND id = $2 AND workspace_id IS NOT NULL AND suggestion_status = 'pending_review'
      RETURNING ${todoColumns}
    `, [userId, id, status]);
    if (result.rows[0]) return result.rows[0];
    const todo = await pool.query("SELECT id FROM todos WHERE user_id = $1 AND id = $2", [userId, id]);
    if (!todo.rowCount) throw new NotFoundException("Todo not found");
    throw new ConflictException("Only pending suggestions can be reviewed");
  }
}
