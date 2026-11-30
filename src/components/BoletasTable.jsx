import { Accordion, Badge, Table } from "react-bootstrap";
import { formatPrice } from "../utils/formatters";

// Lista de boletas desplegables: al abrir una se ve su detalle.
// La usan Mis pedidos, Admin y Panel de ventas.
function BoletasTable({ boletas, mostrarCliente = true }) {
  if (boletas.length === 0) {
    return <p>No hay boletas registradas.</p>;
  }

  return (
    <Accordion>
      {boletas.map((b) => (
        <Accordion.Item eventKey={String(b.id)} key={b.id}>
          <Accordion.Header>
            <div className="d-flex flex-wrap align-items-center gap-3 w-100 me-3">
              <strong>Boleta #{b.id}</strong>
              <span>{new Date(b.fecha).toLocaleString("es-CL")}</span>
              {mostrarCliente && <span>{b.cliente} ({b.correoCliente})</span>}
              <Badge bg="success" className="ms-auto">{formatPrice(b.total)}</Badge>
            </div>
          </Accordion.Header>
          <Accordion.Body>
            <Table size="sm" responsive className="mb-0">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Prenda</th>
                  <th>Cantidad</th>
                  <th>Precio unitario</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {b.detalles.map((d) => (
                  <tr key={d.productoId}>
                    <td>{d.code}</td>
                    <td>{d.name}</td>
                    <td>{d.cantidad}</td>
                    <td>{formatPrice(d.precioUnitario)}</td>
                    <td>{formatPrice(d.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Accordion.Body>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export default BoletasTable;