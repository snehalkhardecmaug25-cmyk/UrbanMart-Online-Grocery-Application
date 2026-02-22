import { Container, Card, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

export function Account() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isLoggedIn = !!user;
  const adminMode = localStorage.getItem("adminMode") === "1";
  const isAdmin = (user?.role === "admin") && adminMode;

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!isLoggedIn) {
    return (
      <Container className="my-5">
        <Card className="p-4">
          <h4>You are not logged in</h4>
          <p>Please login to view your account.</p>
          <Button as={Link} to="/login" variant="primary">Go to Login</Button>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Card className="p-4">
        <h3 className="mb-3">My Account</h3>
        <p className="mb-1"><strong>Name:</strong> {user.name}</p>
        <p className="mb-1"><strong>Email:</strong> {user.email}</p>
        <p className="mb-3"><strong>Role:</strong> {user.role}</p>
        <div className="d-flex gap-2">
          {!isAdmin && (
            <Button as={Link} to="/orders/my" variant="secondary">My Orders</Button>
          )}
          <Button variant="outline-danger" onClick={logout}>Logout</Button>
        </div>
      </Card>
    </Container>
  );
}
