import { pool } from "../config/database.js";

class User {
  static async findByEmail(email) {
    const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
    return rows[0] || null;
  }

  static async findById(id) {
    const [rows] = await pool.query("SELECT * FROM users WHERE id=?", [id]);
    return rows[0] || null;
  }

  static async create(userData) {
    const { name, email, password_hash, role = "user" } = userData;
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [name, email, password_hash, role]
    );
    return {
      id: result.insertId,
      name,
      email,
      role
    };
  }

  static async emailExists(email) {
    const [rows] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    return rows.length > 0;
  }
}

export default User;

