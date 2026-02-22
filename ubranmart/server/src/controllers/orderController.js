import Order from "../models/Order.js";

class OrderController {
  async placeOrder(req, res) {
    try {
      const userId = req.user?.id;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const { items, address, city, state, pincode, phone, total } = req.body;
      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "No items to order" });
      }
      if (!address || !city || !pincode || !phone) {
        return res.status(400).json({ message: "Incomplete address details" });
      }

      const order = await Order.createOrder({
        userId,
        items,
        shipping: { address, city, state: state || "", pincode, phone },
        total
      });
      res.status(201).json(order);
    } catch (err) {
      console.error("Place order error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async getMyOrders(req, res) {
    try {
      const userId = req.user?.id;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const orders = await Order.findByUser(userId);
      res.json(orders);
    } catch (err) {
      console.error("Get my orders error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async getOrderById(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);
      if (!order) return res.status(404).json({ message: "Order not found" });

      if (req.user.role !== "admin" && order.user_id !== req.user.id) {
        return res.status(403).json({ message: "Forbidden" });
      }
      res.json(order);
    } catch (err) {
      console.error("Get order error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async listAllOrders(req, res) {
    try {
      const orders = await Order.findAll();
      res.json(orders);
    } catch (err) {
      console.error("List all orders error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }

  async updateOrderStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const allowed = ["placed", "processing", "shipped", "delivered", "cancelled"];
      if (!allowed.includes(status)) return res.status(400).json({ message: "Invalid status" });
      const order = await Order.updateStatus(id, status);
      if (!order) return res.status(404).json({ message: "Order not found" });
      res.json(order);
    } catch (err) {
      console.error("Update order status error:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
}

export default new OrderController();
