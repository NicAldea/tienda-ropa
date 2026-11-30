import axios from "axios";
import { LOCAL_STORAGE_SESSION_KEY, ROUTE_PATHS } from "../utils/constants";
import { getJsonFromLocalStorage } from "../utils/localStorage";

// Instancia de axios con la dirección base del backend
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8080/api/v1",
  headers: { "Content-Type": "application/json" },
});

// INTERCEPTOR DE PETICIÓN: agrega el JWT a cada llamada si hay sesión
api.interceptors.request.use((config) => {
  const session = getJsonFromLocalStorage(LOCAL_STORAGE_SESSION_KEY);
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

// INTERCEPTOR DE RESPUESTA: si el backend responde 401 con sesión activa,
// el token venció o fue alterado → se cierra la sesión y se envía al login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const session = getJsonFromLocalStorage(LOCAL_STORAGE_SESSION_KEY);
    if (error.response?.status === 401 && session?.token) {
      localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
      window.location.href = `${ROUTE_PATHS.SIGN_IN}?expirada=1`;
    }
    return Promise.reject(error);
  }
);

// Convierte cualquier error de axios en un mensaje legible
export function getErrorMessage(error) {
  if (!error.response) {
    return "No se pudo conectar con el servidor. ¿Está encendido el backend?";
  }
  return error.response.data?.message ?? "Ocurrió un error inesperado";
}