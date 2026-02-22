import Product from "../models/Product.js";
import AdminActivity from "../models/AdminActivity.js";

class ProductController {
  async getAllProducts(req, res) {
    try {
      const { category, search } = req.query;
      const filters = { category, search };
      const products = await Product.findAll(filters);
      res.json(products);
    } catch (err) {
      console.error("Get products error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (err) {
      console.error("Get product error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async createProduct(req, res) {
    try {
      const { name, price, image, description, category } = req.body;

      if (!name || !price || !image || !description || !category) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const product = await Product.create({
        name,
        price,
        image,
        description,
        category
      });

      try {
        await AdminActivity.log({
          adminUserId: req.user?.id,
          adminEmail: req.user?.email,
          action: "create",
          productId: product?.id,
          productName: product?.name,
          details: JSON.stringify(product || {})
        });
      } catch (e) {
        console.log("Failed to log admin activity");
      }

      res.status(201).json(product);
    } catch (err) {
      console.error("Create product error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { name, price, image, description, category } = req.body;

      const product = await Product.update(id, {
        name,
        price,
        image,
        description,
        category
      });

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      try {
        await AdminActivity.log({
          adminUserId: req.user?.id,
          adminEmail: req.user?.email,
          action: "update",
          productId: product?.id,
          productName: product?.name,
          details: JSON.stringify(product || {})
        });
      } catch (e) {
        console.log("Failed to log admin activity");
      }

      res.json(product);
    } catch (err) {
      console.error("Update product error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const before = await Product.findById(id);
      const deleted = await Product.delete(id);

      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }

      try {
        await AdminActivity.log({
          adminUserId: req.user?.id,
          adminEmail: req.user?.email,
          action: "delete",
          productId: Number(id),
          productName: before?.name,
          details: JSON.stringify(before || { id })
        });
      } catch (e) {
        console.log("Failed to log admin activity");
      }

      res.json({ success: true, message: "Product deleted successfully" });
    } catch (err) {
      console.error("Delete product error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
}

export default new ProductController();

