import { Router } from "express";
import productController from "../controllers/productController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", productController.getAllProducts.bind(productController));
router.get("/:id", productController.getProductById.bind(productController));
router.post("/", authMiddleware("admin"), productController.createProduct.bind(productController));
router.put("/:id", authMiddleware("admin"), productController.updateProduct.bind(productController));
router.delete("/:id", authMiddleware("admin"), productController.deleteProduct.bind(productController));

export default router;


