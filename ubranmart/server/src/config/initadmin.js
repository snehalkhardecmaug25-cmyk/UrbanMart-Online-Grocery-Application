import { pool } from "./database.js";
import bcrypt from "bcryptjs";

async function initAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@urbanmart.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

  const [rows] = await pool.query("SELECT id FROM users WHERE email=?", [adminEmail]);
  
  if (rows.length === 0) {
    const password_hash = await bcrypt.hash(adminPassword, 10);
    await pool.query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)",
      ["Admin", adminEmail, password_hash, "admin"]
    );
    console.log("Admin user created");
  } else {
    console.log("Admin user already exists");
  }
}

initAdmin().catch(console.error);
