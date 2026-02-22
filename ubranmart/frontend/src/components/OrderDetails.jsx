import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Card, Table, Badge, Alert, Button } from "react-bootstrap";
import { fetchOrderById } from "../api/orders";

export function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchOrderById(id);
        setOrder(data);
      } catch (e) {
        setError(e?.response?.data?.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <div className="spinner-border text-primary" role="status" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  if (!order) return null;

  return (
    <Container className="my-5">
      <Card className="p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="mb-0">Order #{order.id}</h3>
          <Badge bg="info" className="text-uppercase">{order.status}</Badge>
        </div>
        <p className="mb-1"><strong>Placed On:</strong> {new Date(order.created_at).toLocaleString()}</p>
        <p className="mb-3"><strong>Total:</strong> ₹{order.total_amount}</p>

        <h5 className="mt-3">Delivery Address</h5>
        <p className="mb-3">
          {order.address}, {order.city}, {order.state} - {order.pincode}<br />
          Phone: {order.phone}
        </p>

        <h5>Items</h5>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Product</th>
              <th>Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((it) => (
              <tr key={it.id}>
                <td>
                  <div style={{ width: 50, height: 50, overflow: "hidden", borderRadius: 6 }}>
                    <img src={it.image} alt={it.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.display = "none"; e.target.parentElement.innerHTML = "🛒"; }} />
                  </div>
                </td>
                <td>{it.name}</td>
                <td>₹{it.price}</td>
                <td>{it.quantity}</td>
                <td>₹{Number(it.price) * Number(it.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <div className="d-flex gap-2">
          <Button as={Link} to="/orders/my" variant="secondary">My Orders</Button>
          <Button as={Link} to="/" variant="primary">Continue Shopping</Button>
        </div>
      </Card>
    </Container>
  );
}
