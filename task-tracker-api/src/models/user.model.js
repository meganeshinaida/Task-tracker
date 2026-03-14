import pool from "../config/db.js";

const UserModel = {
  async create(user) {
    const { username, email, password } = user;
    const query = `
      INSERT INTO users (username, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, username, email, created_at
    `;
    const values = [username, email, password];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  async findByEmail(email) {
    const query = "SELECT * FROM users WHERE email = $1";
    const { rows } = await pool.query(query, [email]);
    return rows[0];
  },

  async findById(id) {
    const query =
      "SELECT id, username, email, created_at FROM users WHERE id = $1";
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  },

  async findByUsername(username) {
    const query = "SELECT * FROM users WHERE username = $1";
    const { rows } = await pool.query(query, [username]);
    return rows[0];
  },
};

export default UserModel;
