import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";

export function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });
    const [showAlert, setShowAlert] = useState(false);
    const [error, setError] = useState("");
    const [loginAs, setLoginAs] = useState("user");
    const [validation, setValidation] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                setValidation("Please enter a valid email address");
                return;
            }
            if (!formData.password) {
                setValidation("Please enter your password");
                return;
            }
            setValidation("");
            const res = await loginUser({ email: formData.email, password: formData.password });
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));
            setShowAlert(true);
            
            if (loginAs === "admin" && res.user?.role === "admin") {
                localStorage.setItem("adminMode", "1");
                setTimeout(() => navigate("/products"), 800);
            } else {
                localStorage.removeItem("adminMode");
                setTimeout(() => navigate("/"), 800);
            }
        } catch (err) {
            setError(err?.response?.data?.message || "Login failed");
        }
    };

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={5}>
                    <Card>
                        <Card.Body>
                            <h2 className="text-center mb-4">Login</h2>
                            
                            {showAlert && (
                                <Alert variant="success">
                                    Login successful! Welcome back!
                                </Alert>
                            )}
                            {error && (
                                <Alert variant="danger">{error}</Alert>
                            )}
                            {validation && (
                                <Alert variant="warning">{validation}</Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Login as</Form.Label>
                                    <div className="d-flex gap-3">
                                        <Form.Check
                                            inline
                                            type="radio"
                                            id="login-as-user"
                                            label="User"
                                            name="loginAs"
                                            value="user"
                                            checked={loginAs === "user"}
                                            onChange={(e) => setLoginAs(e.target.value)}
                                        />
                                        <Form.Check
                                            inline
                                            type="radio"
                                            id="login-as-admin"
                                            label="Admin"
                                            name="loginAs"
                                            value="admin"
                                            checked={loginAs === "admin"}
                                            onChange={(e) => setLoginAs(e.target.value)}
                                        />
                                    </div>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100 mb-3">
                                    Login
                                </Button>

                                <div className="text-center">
                                    <p>
                                        Don't have an account?{" "}
                                        <Link to="/signup">Sign up here</Link>
                                    </p>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

