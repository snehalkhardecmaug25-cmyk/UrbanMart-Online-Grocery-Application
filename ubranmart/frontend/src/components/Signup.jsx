import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

export function Signup() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [showAlert, setShowAlert] = useState(false);
    const [error, setError] = useState("");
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
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.name || formData.name.trim().length < 2) {
            setValidation("Please enter your full name (min 2 characters)");
            return;
        }
        if (!emailRegex.test(formData.email)) {
            setValidation("Please enter a valid email address");
            return;
        }
        if (!formData.password || formData.password.length < 6) {
            setValidation("Password must be at least 6 characters long");
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setValidation("Passwords do not match");
            return;
        }
        setValidation("");
        try {
            const res = await registerUser({ name: formData.name, email: formData.email, password: formData.password });
            setShowAlert(true);
            setTimeout(() => navigate("/login"), 1200);
        } catch (err) {
            setError(err?.response?.data?.message || "Registration failed");
        }
    };

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={5}>
                    <Card>
                        <Card.Body>
                            <h2 className="text-center mb-4">Sign Up</h2>
                            
                            {showAlert && (
                                <Alert variant="success">
                                    Account created successfully! Please login to continue.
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
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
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
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100 mb-3">
                                    Sign Up
                                </Button>

                                <div className="text-center">
                                    <p>
                                        Already have an account?{" "}
                                        <Link to="/login">Login here</Link>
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

