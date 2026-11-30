import { useState } from "react";
import { LOCAL_STORAGE_SESSION_KEY } from "../utils/constants";
import { getJsonFromLocalStorage } from "../utils/localStorage";
import { isTokenExpired } from "../utils/jwt";

// Lee la sesión guardada; si no tiene token o el token venció, la descarta
function loadSession() {
  const session = getJsonFromLocalStorage(LOCAL_STORAGE_SESSION_KEY);
  if (!session?.token || isTokenExpired(session.token)) {
    localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
    return null;
  }
  return session;
}

export function useSession() {
  const [userSession, setUserSession] = useState(loadSession);
  const isLogged = userSession !== null;

  // Recibe la respuesta del backend: { token, usuario }
  const signIn = ({ token, usuario }) => {
    const session = { token, ...usuario, username: usuario.nombre };
    setUserSession(session);
    localStorage.setItem(LOCAL_STORAGE_SESSION_KEY, JSON.stringify(session));
  };

  const signOut = () => {
    setUserSession(null);
    localStorage.removeItem(LOCAL_STORAGE_SESSION_KEY);
  };

  // hasRole("admin", "vendedor") → true si el usuario tiene alguno de esos roles
  const hasRole = (...roles) => isLogged && roles.includes(userSession.role);

  return { userSession, isLogged, signIn, signOut, hasRole };
}