import pool from "../config/db.js";

const TaskModel = {
  async create(task) {
    const { title, description, priority, status, due_date, category_id } =
      task;
    const query = `
            INSERT INTO tasks (title, description, priority, status, due_date, category_id)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `;
    const values = [
      title,
      description,
      priority || "Medium",
      status || "Pending",
      due_date,
      category_id,
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  async findAll(filters = {}) {
    // Using tasks_view as defined in schema to get category_name and is_overdue
    let query = "SELECT * FROM tasks_view WHERE 1=1";
    const values = [];
    let paramCounter = 1;

    if (filters.status) {
      query += ` AND status = $${paramCounter++}`;
      values.push(filters.status);
    }
    if (filters.priority) {
      query += ` AND priority = $${paramCounter++}`;
      values.push(filters.priority);
    }
    if (filters.search) {
      // Leveraging the GIN index for Full-Text Search
      query += ` AND to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(description, '')) @@ plainto_tsquery('english', $${paramCounter++})`;
      values.push(filters.search);
    }

    query += " ORDER BY created_at DESC";

    const { rows } = await pool.query(query, values);
    return rows;
  },

  async findById(id) {
    const query = "SELECT * FROM tasks_view WHERE id = $1";
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  },

  async update(id, task) {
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
            WHERE id = $7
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
    ];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  async delete(id) {
    const query = "DELETE FROM tasks WHERE id = $1 RETURNING id";
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  },
};

export default TaskModel;
