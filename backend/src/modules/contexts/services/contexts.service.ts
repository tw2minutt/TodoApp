import { Injectable, NotFoundException } from "@nestjs/common";
import type { PoolClient } from "pg";
import { createPageMeta, getOffset } from "../../../base/api/query/pagination.js";
import { pool } from "../../../base/db/database.js";
import type { WorkspaceContextEntity } from "../interfaces/context.types.js";
import type { ContextFilterDto, CreateContextDto, UpdateContextDto } from "../dtos/context.dto.js";

const columns = `id, user_id AS "userId", category, title, description, metadata,
  master_summary AS "masterSummary", is_active AS "isActive",
  created_at AS "createdAt", updated_at AS "updatedAt"`;

@Injectable()
export class ContextsService {
  async list(userId: number, filter: ContextFilterDto) {
    const condition = `user_id = $1 AND ($2::text IS NULL OR category = $2)
      AND ($3::boolean IS NULL OR is_active = $3)`;
    const values = [userId, filter.category ?? null, filter.isActive ?? null];
    const [items, count] = await Promise.all([
      pool.query<WorkspaceContextEntity>(`
        SELECT ${columns} FROM workspace_contexts WHERE ${condition}
        ORDER BY is_active DESC, updated_at DESC, id DESC LIMIT $4 OFFSET $5
      `, [...values, filter.limit, getOffset(filter)]),
      pool.query<{ count: string }>(`SELECT COUNT(*) FROM workspace_contexts WHERE ${condition}`, values),
    ]);
    return { items: items.rows, meta: createPageMeta(filter, Number(count.rows[0]?.count ?? 0)) };
  }

  create(userId: number, input: CreateContextDto) {
    return this.changeActive(userId, async (client) => {
      const result = await client.query<WorkspaceContextEntity>(`
        INSERT INTO workspace_contexts (user_id, category, title, description, metadata, is_active)
        VALUES ($1, $2, $3, $4, $5, TRUE) RETURNING ${columns}
      `, [userId, input.category, input.title, input.description ?? null, input.metadata ?? {}]);
      return result.rows[0]!;
    });
  }

  async update(userId: number, id: number, input: UpdateContextDto) {
    const result = await pool.query<WorkspaceContextEntity>(`
      UPDATE workspace_contexts
      SET category = COALESCE($3, category), title = COALESCE($4, title),
          description = COALESCE($5, description), metadata = metadata || COALESCE($6::jsonb, '{}'),
          master_summary = COALESCE($7, master_summary), updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $1 AND id = $2 RETURNING ${columns}
    `, [userId, id, input.category, input.title, input.description, input.metadata, input.masterSummary]);
    if (!result.rows[0]) throw new NotFoundException("Workspace not found");
    return result.rows[0];
  }

  activate(userId: number, id: number) {
    return this.changeActive(userId, async (client) => {
      const result = await client.query<WorkspaceContextEntity>(`
        UPDATE workspace_contexts SET is_active = TRUE, updated_at = CURRENT_TIMESTAMP
        WHERE user_id = $1 AND id = $2 RETURNING ${columns}
      `, [userId, id]);
      if (!result.rows[0]) throw new NotFoundException("Workspace not found");
      return result.rows[0];
    });
  }

  private async changeActive(
    userId: number,
    selectWorkspace: (client: PoolClient) => Promise<WorkspaceContextEntity>,
  ) {
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const user = await client.query("SELECT id FROM users WHERE id = $1 FOR UPDATE", [userId]);
      if (!user.rowCount) throw new NotFoundException("User not found");
      await client.query("UPDATE workspace_contexts SET is_active = FALSE WHERE user_id = $1 AND is_active", [userId]);
      const workspace = await selectWorkspace(client);
      await client.query("COMMIT");
      return workspace;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
