import { useEffect, useState } from "react";
import { Alert } from "react-bootstrap";
import BoletasTable from "../components/BoletasTable";
import Loading from "../components/Loading";
import { getErrorMessage } from "../services/api";
import { getMisBoletas } from "../services/boletas";

function Orders() {
  const [boletas, setBoletas] = useState(undefined);
  const [error, setError] = useState("");

  // GET /api/v1/boletas/mis-boletas → solo las compras del usuario del token
  useEffect(() => {
    getMisBoletas()
      .then(setBoletas)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (boletas === undefined) return <Loading />;

  return (
    <>
      <h1>Mis pedidos</h1>
      <hr />
      <BoletasTable boletas={boletas} mostrarCliente={false} />
    </>
  );
}

export default Orders;