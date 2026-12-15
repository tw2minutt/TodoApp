import { readFile } from "node:fs/promises";
import { pool } from "../base/db/database.js";

try {
  const migration = new URL("./001-workspaces-and-todo-review.sql", import.meta.url);
  const sql = await readFile(migration, "utf8");
  await pool.query(sql);
  console.log("Workspace and Todo review migration applied");
} finally {
  await pool.end();
}
