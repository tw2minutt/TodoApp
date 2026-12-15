BEGIN;

CREATE TABLE IF NOT EXISTS workspace_contexts (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  category VARCHAR(16) NOT NULL CHECK (category IN ('game', 'study', 'work', 'general')),
  title VARCHAR(100) NOT NULL,
  description VARCHAR(500),
  metadata JSONB NOT NULL DEFAULT '{}',
  master_summary TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (id, user_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS workspace_contexts_one_active_per_user
  ON workspace_contexts (user_id) WHERE is_active;

ALTER TABLE todos
  ADD COLUMN IF NOT EXISTS workspace_id INTEGER,
  ADD COLUMN IF NOT EXISTS priority_score INTEGER NOT NULL DEFAULT 50 CHECK (priority_score BETWEEN 1 AND 100),
  ADD COLUMN IF NOT EXISTS subtasks JSONB NOT NULL DEFAULT '[]',
  ADD COLUMN IF NOT EXISTS ai_suggestions JSONB,
  ADD COLUMN IF NOT EXISTS suggestion_status VARCHAR(20) NOT NULL DEFAULT 'manual'
    CHECK (suggestion_status IN ('manual', 'pending_review', 'accepted', 'rejected')),
  ADD COLUMN IF NOT EXISTS ai_generated_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS normalized_title TEXT,
  ADD COLUMN IF NOT EXISTS dedupe_key TEXT,
  ADD COLUMN IF NOT EXISTS source_request_id UUID,
  ADD COLUMN IF NOT EXISTS created_by_source VARCHAR(6) NOT NULL DEFAULT 'manual'
    CHECK (created_by_source IN ('manual', 'ai'));

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'todos_workspace_owner_fk' AND conrelid = 'todos'::regclass
  ) THEN
    ALTER TABLE todos
      ADD CONSTRAINT todos_workspace_owner_fk FOREIGN KEY (workspace_id, user_id)
        REFERENCES workspace_contexts (id, user_id),
      ADD CONSTRAINT todos_workspace_owner_required CHECK (workspace_id IS NULL OR user_id IS NOT NULL);
  END IF;
END
$$;

CREATE INDEX IF NOT EXISTS todos_workspace_list_idx
  ON todos (user_id, workspace_id, suggestion_status, id DESC);

CREATE UNIQUE INDEX IF NOT EXISTS todos_ai_dedupe_idx
  ON todos (user_id, workspace_id, dedupe_key)
  WHERE created_by_source = 'ai' AND dedupe_key IS NOT NULL;

COMMIT;
