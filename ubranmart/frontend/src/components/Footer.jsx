import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export function Footer() {
    return (
        <footer className="bg-dark text-light mt-5 py-5">
            <Container>
                <Row>
                    <Col md={4} className="mb-4">
                        <h5>🛒 Urban Mart</h5>
                        <p>
                            Your trusted grocery delivery partner. 
                            Get fresh groceries delivered to your doorstep!
                        </p>
                        <div>
                            <span className="me-3">📧 contact@urbanmart.com</span>
                            <span>📞 +91 12345 67890</span>
                        </div>
                    </Col>
                    <Col md={2} className="mb-4">
                        <h6>Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-light text-decoration-none">Home</Link></li>
                            <li><Link to="/products" className="text-light text-decoration-none">Products</Link></li>
                            <li><Link to="/cart" className="text-light text-decoration-none">Cart</Link></li>
                        </ul>
                    </Col>
                    <Col md={2} className="mb-4">
                        <h6>Company</h6>
                        <ul className="list-unstyled">
                            <li><Link to="/about-us" className="text-light text-decoration-none">About Us</Link></li>
                            <li><Link to="/contact-us" className="text-light text-decoration-none">Contact Us</Link></li>
                        </ul>
                    </Col>
                    <Col md={2} className="mb-4">
                        <h6>Account</h6>
                        <ul className="list-unstyled">
                            <li><Link to="/login" className="text-light text-decoration-none">Login</Link></li>
                            <li><Link to="/signup" className="text-light text-decoration-none">Sign Up</Link></li>
                        </ul>
                    </Col>
                    <Col md={2} className="mb-4">
                        <h6>Follow Us</h6>
                        <div>
                            <a href="#" className="text-light me-3 text-decoration-none">Facebook</a><br />
                            <a href="#" className="text-light me-3 text-decoration-none">Twitter</a><br />
                            <a href="#" className="text-light me-3 text-decoration-none">Instagram</a>
                        </div>
                    </Col>
                </Row>
                <hr className="bg-light" />
                <Row>
                    <Col className="text-center">
                        <p className="mb-0">
                            &copy; {new Date().getFullYear()} Urban Mart. All rights reserved.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}

