import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export function Home() {
    return (
        <div>
            <div 
                style={{
                    backgroundImage: "url('/main_banner_bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    minHeight: "400px",
                    position: "relative"
                }}
                className="text-white py-5 d-flex align-items-center"
            >
                <div 
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "rgba(0, 0, 0, 0.4)"
                    }}
                ></div>
                <Container style={{ position: "relative", zIndex: 1 }}>
                    <Row>
                        <Col>
                            <h1 className="display-4 fw-bold">Welcome to Urban Mart</h1>
                            <p className="lead fs-4">Your trusted grocery delivery partner</p>
                            <p className="fs-5">Get fresh groceries delivered to your doorstep!</p>
                            {/* <Button as={Link} to="/products" variant="light" size="lg" className="mt-3">
                                Shop Now
                            </Button> */}
                        </Col>
                    </Row>
                </Container>
            </div>

            <Container className="my-5">
                <Row>
                    <Col md={4} className="mb-4">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div className="display-4 mb-3">🚚</div>
                                <Card.Title>Fast Delivery</Card.Title>
                                <Card.Text>
                                    Get your groceries delivered within 2 hours
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4} className="mb-4">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div className="display-4 mb-3">🥬</div>
                                <Card.Title>Fresh Products</Card.Title>
                                <Card.Text>
                                    Only the freshest products from local markets
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4} className="mb-4">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div className="display-4 mb-3">💰</div>
                                <Card.Title>Best Prices</Card.Title>
                                <Card.Text>
                                    Competitive prices with great discounts
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            <Container className="my-5">
                <h2 className="text-center mb-4">Shop Our Products</h2>
                <Row>
                    <Col md={3} className="mb-3">
                        <Card className="h-100 shadow-sm" style={{ overflow: "hidden", cursor: "pointer" }} >
                            <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
                                <img 
                                    src="/apple_image.png" 
                                    alt="Fruits" 
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            </div>
                            <Card.Body className="text-center">
                                <Card.Title>Fruits</Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-3">
                        <Card className="h-100 shadow-sm" style={{ overflow: "hidden", cursor: "pointer" }} >
                            <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
                                <img 
                                    src="/carrot_image.png" 
                                    alt="Vegetables" 
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            </div>
                            <Card.Body className="text-center">
                                <Card.Title>Vegetables</Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-3">
                        <Card className="h-100 shadow-sm" style={{ overflow: "hidden", cursor: "pointer" }} >
                            <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
                                <img 
                                    src="/dairy_product_image.png" 
                                    alt="Dairy" 
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            </div>
                            <Card.Body className="text-center">
                                <Card.Title>Dairy</Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={3} className="mb-3">
                        <Card className="h-100 shadow-sm" style={{ overflow: "hidden", cursor: "pointer" }}>
                            <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
                                <img 
                                    src="/brown_bread_image.png" 
                                    alt="Bakery" 
                                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                />
                            </div>
                            <Card.Body className="text-center">
                                <Card.Title>Bakery</Card.Title>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}
