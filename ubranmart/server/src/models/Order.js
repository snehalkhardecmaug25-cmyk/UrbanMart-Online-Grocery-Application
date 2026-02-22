import { pool } from "../config/database.js";

class Order {
  static async createOrder({ userId, items, shipping, total }) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [orderResult] = await conn.query(
        "INSERT INTO orders (user_id, total_amount, address, city, state, pincode, phone, status) VALUES (?,?,?,?,?,?,?, 'placed')",
        [
          userId,
          total,
          shipping.address,
          shipping.city,
          shipping.state,
          shipping.pincode,
          shipping.phone
        ]
      );
      const orderId = orderResult.insertId;

      for (const item of items) {
        await conn.query(
          "INSERT INTO order_items (order_id, product_id, name, price, quantity, image) VALUES (?,?,?,?,?,?)",
          [orderId, item.id, item.name, item.price, item.quantity, item.image]
        );
      }

      await conn.commit();
      return await this.findById(orderId);
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }

  static async findById(id) {
    const [orders] = await pool.query("SELECT * FROM orders WHERE id=?", [id]);
    if (!orders.length) return null;
    const order = orders[0];
    const [items] = await pool.query("SELECT * FROM order_items WHERE order_id=?", [id]);
    return { ...order, items };
  }

  static async findByUser(userId) {
    const [rows] = await pool.query(
      "SELECT * FROM orders WHERE user_id=? ORDER BY created_at DESC",
      [userId]
    );
    return rows;
  }

  static async findAll() {
    const [rows] = await pool.query(
      `SELECT o.*, u.name as user_name, u.email as user_email
       FROM orders o JOIN users u ON o.user_id = u.id
       ORDER BY o.created_at DESC`
    );
    return rows;
  }

  static async updateStatus(id, status) {
    const [result] = await pool.query("UPDATE orders SET status=? WHERE id=?", [status, id]);
    if (result.affectedRows === 0) return null;
    return await this.findById(id);
  }
}

export default Order;
