import { api } from "./client";

export async function fetchProducts({ category, search } = {}) {
  const params = {};
  if (category) params.category = category;
  if (search) params.search = search;
  const { data } = await api.get("/api/products", { params });
  return data;
}

export async function createProduct(product) {
  const { data } = await api.post("/api/products", product);
  return data;
}

export async function updateProduct(id, product) {
  const { data } = await api.put(`/api/products/${id}`, product);
  return data;
}

export async function deleteProduct(id) {
  const { data } = await api.delete(`/api/products/${id}`);
  return data;
}



