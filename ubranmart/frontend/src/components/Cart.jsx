import { Container, Row, Col, Card, Button, Table, Badge, Alert, Form } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orders";

export function Cart() {
    const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
    const [showConfirm, setShowConfirm] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [deliveryAddress, setDeliveryAddress] = useState({
        address: "",
        city: "",
        state: "",
        pincode: "",
        phone: ""
    });
    const navigate = useNavigate();

    const deliveryCharge = 50;
    const tax = Math.round(getTotalPrice() * 0.05); // 5% tax
    const finalTotal = getTotalPrice() + deliveryCharge + tax;

    const handlePlaceOrder = () => {
        if (!deliveryAddress.address || !deliveryAddress.city || !deliveryAddress.pincode || !deliveryAddress.phone) {
            alert("Please fill in all delivery address fields!");
            return;
        }
        setShowConfirm(true);
    };

    const handleConfirmOrder = async () => {
        const user = JSON.parse(localStorage.getItem("user") || "null");
        if (!user) {
            alert("Please login to place an order.");
            navigate("/login");
            return;
        }
        try {
            setOrderPlaced(true);
            const order = await placeOrder({
                items: cartItems,
                address: deliveryAddress.address,
                city: deliveryAddress.city,
                state: deliveryAddress.state,
                pincode: deliveryAddress.pincode,
                phone: deliveryAddress.phone,
                total: finalTotal
            });
            clearCart();
            navigate(`/orders/${order.id}`);
        } catch (e) {
            setOrderPlaced(false);
            alert(e?.response?.data?.message || "Failed to place order");
        }
    };

    const handleAddressChange = (e) => {
        setDeliveryAddress({
            ...deliveryAddress,
            [e.target.name]: e.target.value
        });
    };

    if (cartItems.length === 0 && !orderPlaced) {
        return (
            <Container className="my-5 text-center">
                <div className="display-1 mb-3">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Start shopping to add items to your cart!</p>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            <Row>
                <Col lg={8} className="mb-4">
                    <h2 className="mb-4">Shopping Cart</h2>
                    <Card>
                        <Card.Body>
                            <Table responsive>
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Name</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div style={{ width: "60px", height: "60px", overflow: "hidden", borderRadius: "8px" }}>
                                                    {item.image?.startsWith("/") ? (
                                                        <img 
                                                            src={item.image} 
                                                            alt={item.name}
                                                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                                            onError={(e) => {
                                                                e.target.style.display = "none";
                                                                e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem">🛒</div>';
                                                            }}
                                                        />
                                                    ) : (
                                                        <div className="display-6">{item.image || "🛒"}</div>
                                                    )}
                                                </div>
                                            </td>
                                            <td>{item.name}</td>
                                            <td>₹{item.price}</td>
                                            <td>
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    -
                                                </Button>
                                                <span className="mx-3">{item.quantity}</span>
                                                <Button
                                                    variant="outline-secondary"
                                                    size="sm"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    +
                                                </Button>
                                            </td>
                                            <td>₹{item.price * item.quantity}</td>
                                            <td>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <hr />
                            <div className="d-flex justify-content-between">
                                <Button variant="danger" onClick={clearCart}>
                                    Clear Cart
                                </Button>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    <h3 className="mb-4">Order Summary</h3>
                    <Card className="sticky-top" style={{ top: "100px" }}>
                        <Card.Body>
                            <h5 className="mb-3">Order Details</h5>
                            <Table borderless size="sm" className="mb-3">
                                <tbody>
                                    <tr>
                                        <td>Subtotal:</td>
                                        <td className="text-end">₹{getTotalPrice()}</td>
                                    </tr>
                                    <tr>
                                        <td>Delivery Charge:</td>
                                        <td className="text-end">₹{deliveryCharge}</td>
                                    </tr>
                                    <tr>
                                        <td>Tax (5%):</td>
                                        <td className="text-end">₹{tax}</td>
                                    </tr>
                                    <tr className="border-top">
                                        <td><strong>Total:</strong></td>
                                        <td className="text-end">
                                            <Badge bg="success" className="fs-6">
                                                ₹{finalTotal}
                                            </Badge>
                                        </td>
                                    </tr>
                                </tbody>
                            </Table>
                            <hr />
                            
                            <h6 className="mb-3">Delivery Address</h6>
                            <Form>
                                <Form.Group className="mb-2">
                                    <Form.Control
                                        type="text"
                                        name="address"
                                        placeholder="Street Address"
                                        value={deliveryAddress.address}
                                        onChange={handleAddressChange}
                                        required
                                        size="sm"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-2">
                                    <Form.Control
                                        type="text"
                                        name="city"
                                        placeholder="City"
                                        value={deliveryAddress.city}
                                        onChange={handleAddressChange}
                                        required
                                        size="sm"
                                    />
                                </Form.Group>
                                <Row className="mb-2">
                                    <Col>
                                        <Form.Control
                                            type="text"
                                            name="state"
                                            placeholder="State"
                                            value={deliveryAddress.state}
                                            onChange={handleAddressChange}
                                            required
                                            size="sm"
                                        />
                                    </Col>
                                    <Col>
                                        <Form.Control
                                            type="text"
                                            name="pincode"
                                            placeholder="Pincode"
                                            value={deliveryAddress.pincode}
                                            onChange={handleAddressChange}
                                            required
                                            size="sm"
                                            maxLength="6"
                                        />
                                    </Col>
                                </Row>
                                <Form.Group className="mb-3">
                                    <Form.Control
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone Number"
                                        value={deliveryAddress.phone}
                                        onChange={handleAddressChange}
                                        required
                                        size="sm"
                                        maxLength="10"
                                    />
                                </Form.Group>
                            </Form>
                            
                            {!showConfirm ? (
                                <Button 
                                    variant="success" 
                                    size="lg" 
                                    className="w-100"
                                    onClick={handlePlaceOrder}
                                >
                                    Place Order
                                </Button>
                            ) : (
                                <div>
                                    <Alert variant="warning" className="mb-3">
                                        <strong>Confirm Your Order</strong>
                                        <p className="mb-0 mt-2">Total Amount: ₹{finalTotal}</p>
                                        <p className="mb-1 mt-2"><strong>Delivery Address:</strong></p>
                                        <p className="mb-0 small">
                                            {deliveryAddress.address}, {deliveryAddress.city}, {deliveryAddress.state} - {deliveryAddress.pincode}<br />
                                            Phone: {deliveryAddress.phone}
                                        </p>
                                        <p className="mb-0 mt-2">Are you sure you want to place this order?</p>
                                    </Alert>
                                    <div className="d-grid gap-2">
                                        <Button 
                                            variant="success" 
                                            size="lg"
                                            onClick={handleConfirmOrder}
                                        >
                                            Confirm Order
                                        </Button>
                                        <Button 
                                            variant="outline-secondary"
                                            onClick={() => setShowConfirm(false)}
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
