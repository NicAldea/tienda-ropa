import { api } from "./api";

// COMPRA: solo se envían id y cantidad; el PRECIO lo pone el servidor
export async function comprar(items) {
  const { data } = await api.post("/boletas", {
    items: items.map((i) => ({ productoId: i.id, cantidad: i.quantity })),
  });
  return data;
}

// Historial del usuario con sesión
export async function getMisBoletas() {
  const { data } = await api.get("/boletas/mis-boletas");
  return data;
}

// Todas las boletas (ADMIN o VENDEDOR)
export async function getBoletas() {
  const { data } = await api.get("/boletas");
  return data;
}