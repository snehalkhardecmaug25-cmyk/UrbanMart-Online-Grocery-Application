import { useEffect, useState } from "react";
import { Container, Card, Table, Badge, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import { fetchMyOrders } from "../api/orders";

export function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMyOrders();
        setOrders(data);
      } catch (e) {
        setError(e?.response?.data?.message || "Failed to load orders");
      }
    };
    load();
  }, []);

  return (
    <Container className="my-5">
      <Card className="p-4">
        <h3 className="mb-3">My Orders</h3>
        {error && <Alert variant="danger">{error}</Alert>}
        {orders.length === 0 ? (
          <p>You haven't placed any orders yet.</p>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>#{o.id}</td>
                  <td>{new Date(o.created_at).toLocaleString()}</td>
                  <td>₹{o.total_amount}</td>
                  <td><Badge bg="secondary" className="text-uppercase">{o.status}</Badge></td>
                  <td><Link to={`/orders/${o.id}`}>View</Link></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </Container>
  );
}
