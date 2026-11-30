import { useEffect, useState } from "react";
import { Alert, Badge, Col, Row } from "react-bootstrap";
import Loading from "../components/Loading";
import { getErrorMessage } from "../services/api";
import { getMe } from "../services/user";

function Profile() {
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState("");

  // GET /api/v1/usuarios/me → el backend sabe quién soy por el token
  useEffect(() => {
    getMe()
      .then(setUser)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (user === undefined) return <Loading />;

  const dato = (titulo, valor) => (
    <Col xs={12} sm={6} className="mb-3">
      <small className="text-muted d-block">{titulo}</small>
      <strong>{valor}</strong>
    </Col>
  );

  return (
    <>
      <h1>Mi perfil</h1>
      <hr />
      <Row className="mt-4">
        <Col xs={12} sm={4} className="text-center mb-4">
          <div
            className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center fs-1"
            style={{ width: 140, height: 140 }}
            aria-hidden="true"
          >
            {user.nombre.charAt(0)}
          </div>
        </Col>
        <Col xs={12} sm={8}>
          <h4>
            {user.nombre} {user.apellidos} <Badge bg="secondary">{user.role}</Badge>
          </h4>
          <p className="text-muted mb-4">{user.correo}</p>
          <Row>
            {dato("RUN", user.run)}
            {dato("Región", user.region)}
            {dato("Comuna", user.comuna)}
            {dato("Dirección", user.direccion)}
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default Profile;