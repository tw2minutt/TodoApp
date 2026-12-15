import { pool } from "../../../base/db/database.js";

export const getTodos = async (
    userId: number
) => {
    const result = await pool.query(`
        SELECT * 
        FROM todos
        WHERE user_id = $1 AND suggestion_status IN ('manual', 'accepted')
        ORDER BY id DESC`,
        [userId]
    );
    return result.rows;
}

export const createTodo = async (
    title: string, 
    userId: number
) => {
    const result = await pool.query(`
        INSERT INTO todos (title, user_id) 
        VALUES ($1, $2) 
        RETURNING *
    `, [title, userId]);
    return result.rows[0];
}

export const updateTodo = async (
    id: number,
    completed: boolean,
    userId: number
) => {
    const result = await pool.query(`
        UPDATE todos    
        SET
            completed = $1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $2 AND user_id = $3
        RETURNING *
    `, [completed, id, userId]
    );
    return result.rows[0];
}

export const deleteTodo = async (id: number, userId: number) => {
    const result = await pool.query(`
        DELETE FROM todos
        WHERE id = $1 AND user_id = $2
        RETURNING *
    `, [id, userId]
    );
    return result.rows[0];
}
