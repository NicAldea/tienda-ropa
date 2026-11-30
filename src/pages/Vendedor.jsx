import { useEffect, useState } from "react";
import { Alert, Tab, Table, Tabs } from "react-bootstrap";
import { NavLink } from "react-router";
import BoletasTable from "../components/BoletasTable";
import { getErrorMessage } from "../services/api";
import { getBoletas } from "../services/boletas";
import { getProducts } from "../services/products";
import { ROUTE_PATHS } from "../utils/constants";
import { formatPrice } from "../utils/formatters";

// Panel del VENDEDOR: solo lectura de productos y órdenes (no puede crear, editar ni borrar)
function Vendedor() {
  const [products, setProducts] = useState([]);
  const [boletas, setBoletas] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts().then(setProducts).catch((err) => setError(getErrorMessage(err)));
    getBoletas().then(setBoletas).catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <>
      <h1>Panel de ventas</h1>
      <p className="text-muted">Vista de solo lectura: productos y órdenes de la tienda.</p>
      {error && <Alert variant="danger">{error}</Alert>}
      <Tabs defaultActiveKey="boletas" className="mb-3">
        <Tab eventKey="boletas" title={`Órdenes (${boletas.length})`}>
          <BoletasTable boletas={boletas} />
        </Tab>
        <Tab eventKey="productos" title={`Productos (${products.length})`}>
          <Table responsive striped className="align-middle">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className={p.stockCritico ? "table-warning" : ""}>
                  <td>{p.code}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{formatPrice(p.price)}</td>
                  <td>{p.stock}{p.stockCritico && " ⚠️ crítico"}</td>
                  <td>
                    <NavLink to={ROUTE_PATHS.PRODUCT_DETAIL_WITH_ID(p.id)}>Ver</NavLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>
      </Tabs>
    </>
  );
}

export default Vendedor;