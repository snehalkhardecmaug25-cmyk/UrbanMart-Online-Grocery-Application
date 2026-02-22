import { pool } from "../config/database.js";

class Product {
  static async findAll(filters = {}) {
    const { category, search } = filters;
    let sql = "SELECT * FROM products";
    const params = [];
    const where = [];

    if (category) {
      where.push("category=?");
      params.push(category);
    }

    if (search) {
      where.push("(name LIKE ? OR description LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    if (where.length) {
      sql += " WHERE " + where.join(" AND ");
    }

    const [rows] = await pool.query(sql, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query("SELECT * FROM products WHERE id=?", [id]);
    return rows[0] || null;
  }

  static async create(productData) {
    const { name, price, image, description, category } = productData;
    const [result] = await pool.query(
      "INSERT INTO products (name, price, image, description, category) VALUES (?, ?, ?, ?, ?)",
      [name, price, image, description, category]
    );
    return await this.findById(result.insertId);
  }

  static async update(id, productData) {
    const { name, price, image, description, category } = productData;
    const [result] = await pool.query(
      "UPDATE products SET name=?, price=?, image=?, description=?, category=? WHERE id=?",
      [name, price, image, description, category, id]
    );
    if (result.affectedRows === 0) {
      return null;
    }
    return await this.findById(id);
  }

  static async delete(id) {
    const [result] = await pool.query("DELETE FROM products WHERE id=?", [id]);
    return result.affectedRows > 0;
  }
}

export default Product;

