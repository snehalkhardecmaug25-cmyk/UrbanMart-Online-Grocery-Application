import { pool } from "../config/database.js";

class AdminActivity {
  static async log({ adminUserId, adminEmail, action, productId, productName, details }) {
    const sql =
      "INSERT INTO admin_activity_logs (admin_user_id, admin_email, action, product_id, product_name, details) VALUES (?,?,?,?,?,?)";
    const params = [adminUserId, adminEmail, action, productId, productName, details || null];
    await pool.query(sql, params);
  }

  static async list({ action, productId, limit = 100, offset = 0 } = {}) {
    const where = [];
    const params = [];
    if (action) {
      where.push("action = ?");
      params.push(action);
    }
    if (productId) {
      where.push("product_id = ?");
      params.push(productId);
    }
    let sql = "SELECT * FROM admin_activity_logs";
    if (where.length) {
      sql += " WHERE " + where.join(" AND ");
    }
    sql += " ORDER BY created_at DESC LIMIT ? OFFSET ?";
    params.push(Number(limit), Number(offset));
    const [rows] = await pool.query(sql, params);
    return rows;
  }
}

export default AdminActivity;


