import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { useState } from "react";

export function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [showAlert, setShowAlert] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
        console.log("Contact form data:", formData);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <Container className="my-5">
            <Row>
                <Col md={6}>
                    <h2 className="mb-4">Contact Us</h2>
                    <Card>
                        <Card.Body>
                            <h4>Get in Touch</h4>
                            <p>
                                <strong>Email:</strong> contact@urbanmart.com
                            </p>
                            <p>
                                <strong>Phone:</strong> +91 12345 67890
                            </p>
                            <p>
                                <strong>Address:</strong><br />
                                123 Grocery Street<br />
                                City, State 12345<br />
                                India
                            </p>
                            <hr />
                            <h5>Business Hours</h5>
                            <p>
                                Monday - Saturday: 8:00 AM - 10:00 PM<br />
                                Sunday: 9:00 AM - 9:00 PM
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card>
                        <Card.Body>
                            <h4 className="mb-4">Send us a Message</h4>
                            
                            {showAlert && (
                                <Alert variant="success">
                                    Thank you! Your message has been sent successfully.
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Your Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Your Email</Form.Label>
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
                                    <Form.Label>Message</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        name="message"
                                        placeholder="Enter your message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100">
                                    Send Message
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

