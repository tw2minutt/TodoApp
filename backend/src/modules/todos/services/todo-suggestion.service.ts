import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { createHash } from "node:crypto";
import { pool } from "../../../base/db/database.js";
import type { TodoItemEntity } from "../interfaces/todo.types.js";
import { normalizeTodoTitle, todoColumns } from "./workspace-todos.service.js";

type SuggestionInput = Pick<TodoItemEntity, "title" | "priorityScore" | "subtasks" | "aiSuggestions"> & {
  sourceRequestId?: string;
};

@Injectable()
export class TodoSuggestionService {
  async create(userId: number, workspaceId: number, input: SuggestionInput) {
    const normalizedTitle = normalizeTodoTitle(input.title);
    const dedupeKey = createHash("sha256").update(`${workspaceId}:${normalizedTitle}`).digest("hex");
    const workspace = await pool.query("SELECT id FROM workspace_contexts WHERE id = $1 AND user_id = $2", [workspaceId, userId]);
    if (!workspace.rowCount) throw new NotFoundException("Workspace not found");

    const duplicate = `user_id = $1 AND workspace_id = $2 AND (
      (created_by_source = 'ai' AND dedupe_key = $4) OR
      (suggestion_status IN ('manual', 'accepted', 'pending_review') AND completed IS NOT TRUE
        AND COALESCE(normalized_title, LOWER(REGEXP_REPLACE(BTRIM(title), '\\s+', ' ', 'g'))) = $3)
    )`;
    const result = await pool.query<TodoItemEntity>(`
      INSERT INTO todos (user_id, workspace_id, title, normalized_title, dedupe_key,
        priority_score, subtasks, ai_suggestions, source_request_id, created_by_source, suggestion_status, ai_generated_at)
      SELECT $1, $2, $5, $3, $4, $6, $7::jsonb, $8::jsonb, $9, 'ai', 'pending_review', CURRENT_TIMESTAMP
      WHERE NOT EXISTS (SELECT 1 FROM todos WHERE ${duplicate})
      ON CONFLICT (user_id, workspace_id, dedupe_key)
        WHERE created_by_source = 'ai' AND dedupe_key IS NOT NULL DO NOTHING
      RETURNING ${todoColumns}
    `, [userId, workspaceId, normalizedTitle, dedupeKey, input.title.trim(), input.priorityScore,
      JSON.stringify(input.subtasks), input.aiSuggestions, input.sourceRequestId]);
    if (result.rows[0]) return { status: "created" as const, todo: result.rows[0] };

    const existing = await pool.query<{ id: number }>(`
      SELECT id FROM todos WHERE ${duplicate}
      ORDER BY id LIMIT 1
    `, [userId, workspaceId, normalizedTitle, dedupeKey]);
    if (!existing.rows[0]) throw new ConflictException("Suggestion changed while saving");
    return { status: "duplicate" as const, existingTodoId: existing.rows[0].id };
  }
}
