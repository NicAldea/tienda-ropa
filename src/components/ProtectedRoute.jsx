import { Alert } from "react-bootstrap";
import { Navigate, Outlet } from "react-router";
import { useSession } from "../hooks/useSession";
import { ROUTE_PATHS } from "../utils/constants";

// "Guardia" de rutas del frontend.
// - Sin sesión: redirige al login.
// - Con sesión pero sin el rol necesario: muestra "sin permiso".
// - Con el rol correcto: muestra la página (<Outlet />).
function ProtectedRoute({ roles }) {
  const { isLogged, hasRole } = useSession();

  if (!isLogged) {
    return <Navigate to={ROUTE_PATHS.SIGN_IN} replace />;
  }

  if (roles && !hasRole(...roles)) {
    return (
      <Alert variant="danger">
        <Alert.Heading>Acceso restringido</Alert.Heading>
        Tu cuenta no tiene permiso para ver esta página.
      </Alert>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;