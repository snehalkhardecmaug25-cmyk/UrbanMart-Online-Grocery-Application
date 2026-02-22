import { Container, Row, Col } from "react-bootstrap";

export function AboutUs() {
    return (
        <Container className="my-5">
            <Row>
                <Col>
                    <h2 className="text-center mb-5">About Urban Mart</h2>
                </Col>
            </Row>

            <Row className="mb-4">
                <Col md={12}>
                    <h3>Our Story</h3>
                    <p>
                        Urban Mart was founded with a simple mission: to make grocery shopping convenient 
                        and accessible for everyone. We understand that your time is valuable, and we're 
                        here to help you save it.
                    </p>
                    <p>
                        We started as a small local business with a vision to revolutionize the way people 
                        shop for groceries. Today, we're proud to serve thousands of customers with fresh, 
                        quality products delivered right to their doorstep.
                    </p>
                </Col>
            </Row>

            <Row className="mb-4">
                <Col md={4}>
                    <h4>Our Mission</h4>
                    <p>
                        To provide fresh, quality groceries at affordable prices with exceptional customer 
                        service and fast delivery.
                    </p>
                </Col>
                <Col md={4}>
                    <h4>Our Vision</h4>
                    <p>
                        To become the most trusted and preferred grocery delivery service in every neighborhood we serve.
                    </p>
                </Col>
                <Col md={4}>
                    <h4>Our Values</h4>
                    <p>
                        Quality, reliability, customer satisfaction, and community support are the core values that drive everything we do.
                    </p>
                </Col>
            </Row>

            {/* Developer Team section */}
            <Row className="mt-5">
                <Col>
                    <h5 className="text-center mb-4">Developed By</h5>
                </Col>
            </Row>
            <Row className="justify-content-center">
                <Col xs={6} md={3} className="text-center border rounded py-3 mx-2">
                    <div>Snehal Kharde</div>
                    <div className="text-muted small">Team Member</div>
                </Col>
                <Col xs={6} md={3} className="text-center border rounded py-3 mx-2">
                    <div>Manish Chaudhari</div>
                    <div className="text-muted small">Team Member</div>
                </Col>
                <Col xs={6} md={3} className="text-center border rounded py-3 mx-2">
                    <div>Rehan Ansari</div>
                    <div className="text-muted small">Team Member</div>
                </Col>
            </Row>
        </Container>
    );
}
