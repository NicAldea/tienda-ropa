import { api } from "./api";

// READ: catálogo completo (público, no necesita token)
export async function getProducts() {
  const { data } = await api.get("/productos");
  return data;
}

// READ: un producto por id
export async function getProductById(id) {
  const { data } = await api.get(`/productos/${id}`);
  return data;
}

// CREATE / UPDATE / DELETE: solo ADMIN (el interceptor envía el token)
export async function createProduct(product) {
  const { data } = await api.post("/productos", product);
  return data;
}

export async function updateProduct(id, product) {
  const { data } = await api.put(`/productos/${id}`, product);
  return data;
}

export async function deleteProduct(id) {
  await api.delete(`/productos/${id}`);
}

// Categorías: para el selector del panel de administración
export async function getCategorias() {
  const { data } = await api.get("/categorias");
  return data;
}