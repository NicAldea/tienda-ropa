import { api } from "./api";

// Datos del usuario dueño del token: GET /api/v1/usuarios/me
export async function getMe() {
  const { data } = await api.get("/usuarios/me");
  return data;
}