import pool from "../config/db.js";

const TaskModel = {
  async create(task, userId) {
    const { title, description, priority, status, due_date, category_id } =
      task;
    const query = `
      INSERT INTO tasks (title, description, priority, status, due_date, category_id, user_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;
    const values = [
      title,
      description,
      priority || "Medium",
      status || "Pending",
      due_date,
      category_id,
      userId,
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  async findAll(filters = {}, userId) {
    let query = "SELECT * FROM tasks_view WHERE user_id = $1";
    const values = [userId];
    let paramCounter = 2;

    if (filters.status) {
      query += ` AND status = $${paramCounter++}`;
      values.push(filters.status);
    }
    if (filters.priority) {
      query += ` AND priority = $${paramCounter++}`;
      values.push(filters.priority);
    }
    if (filters.search) {
      query += ` AND to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(description, '')) @@ plainto_tsquery('english', $${paramCounter++})`;
      values.push(filters.search);
    }

    query += " ORDER BY created_at DESC";

    const { rows } = await pool.query(query, values);
    return rows;
  },

  async findById(id, userId) {
    const query = "SELECT * FROM tasks_view WHERE id = $1 AND user_id = $2";
    const { rows } = await pool.query(query, [id, userId]);
    return rows[0];
  },

  async update(id, task, userId) {
    const { title, description, priority, status, due_date, category_id } =
      task;
    const query = `
      UPDATE tasks
      SET title = COALESCE($1, title),
          description = COALESCE($2, description),
          priority = COALESCE($3, priority),
          status = COALESCE($4, status),
          due_date = COALESCE($5, due_date),
          category_id = COALESCE($6, category_id)
      WHERE id = $7 AND user_id = $8
      RETURNING *
    `;
    const values = [
      title,
      description,
      priority,
      status,
      due_date,
      category_id,
      id,
      userId,
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  async delete(id, userId) {
    const query =
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id";
    const { rows } = await pool.query(query, [id, userId]);
    return rows[0];
  },
};

export default TaskModel;
