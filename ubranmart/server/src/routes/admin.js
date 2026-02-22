import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import AdminActivity from "../models/AdminActivity.js";

const router = Router();

router.get("/activity", authMiddleware("admin"), async (req, res) => {
  try {
    const { action, productId, limit, offset } = req.query;
    const logs = await AdminActivity.list({
      action,
      productId,
      limit: limit ? Number(limit) : 100,
      offset: offset ? Number(offset) : 0
    });
    res.json(logs);
  } catch (err) {
    console.error("List admin activity error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;


