import { api } from "./client";

export async function placeOrder({ items, address, city, state, pincode, phone, total }) {
  const { data } = await api.post("/api/orders", { items, address, city, state, pincode, phone, total });
  return data;
}

export async function fetchMyOrders() {
  const { data } = await api.get("/api/orders/my");
  return data;
}

export async function fetchOrderById(id) {
  const { data } = await api.get(`/api/orders/${id}`);
  return data;
}
