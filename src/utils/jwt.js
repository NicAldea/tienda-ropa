// Lee el payload del JWT (la parte del medio). La firma solo la verifica el backend.
export function getTokenPayload(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

// true si el token no se puede leer o si su fecha "exp" ya pasó
export function isTokenExpired(token) {
  const payload = getTokenPayload(token);
  return !payload || payload.exp * 1000 < Date.now();
}