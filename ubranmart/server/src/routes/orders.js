import { Router } from "express";
import orderController from "../controllers/orderController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", authMiddleware(), orderController.placeOrder.bind(orderController));
router.get("/my", authMiddleware(), orderController.getMyOrders.bind(orderController));
router.get("/:id", authMiddleware(), orderController.getOrderById.bind(orderController));
router.get("/", authMiddleware("admin"), orderController.listAllOrders.bind(orderController));
router.put("/:id/status", authMiddleware("admin"), orderController.updateOrderStatus.bind(orderController));

export default router;
