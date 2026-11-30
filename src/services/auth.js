import { api } from "./api";

// LOGIN: el backend valida las credenciales y devuelve { token, usuario }
export async function login(correo, password) {
  const { data } = await api.post("/auth/login", { correo, password });
  return data;
}

// REGISTRO: crea un CLIENTE en la base de datos y devuelve { token, usuario }
export async function registerUser(user) {
  const { data } = await api.post("/auth/register", user);
  return data;
}