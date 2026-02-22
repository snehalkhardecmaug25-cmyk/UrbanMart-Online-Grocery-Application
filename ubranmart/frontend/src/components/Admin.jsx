import { useEffect, useMemo, useState } from "react";
import { Container, Row, Col, Card, Table, Button, Form, Badge, Alert } from "react-bootstrap";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../api/products";

export function Admin() {
    const [products, setProducts] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [form, setForm] = useState({
        name: "",
        price: "",
        image: "",
        description: "",
        category: "fruits"
    });

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const data = await fetchProducts();
                setProducts(data);
            } catch (e) {
                setError("Failed to load products. Make sure you're logged in as admin.");
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const resetForm = () => {
        setEditingId(null);
        setForm({ name: "", price: "", image: "", description: "", category: "fruits" });
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const priceNumber = Number(form.price);
        if (!form.name || !form.image || !form.category || !form.description || Number.isNaN(priceNumber)) {
            setError("Please fill all fields correctly (price must be a number)");
            return;
        }

        try {
            setError("");
            setSuccess("");
            if (editingId) {
                const updated = await updateProduct(editingId, { ...form, price: priceNumber });
                setProducts(products.map((p) => (p.id === editingId ? updated : p)));
                setSuccess("Product updated successfully!");
            } else {
                const newProduct = await createProduct({ ...form, price: priceNumber });
                setProducts([...products, newProduct]);
                setSuccess("Product added successfully!");
            }
            resetForm();
            setTimeout(() => setSuccess(""), 3000);
        } catch (e) {
            setError(e?.response?.data?.message || "Operation failed. Make sure you're logged in as admin.");
        }
    };

    const onEdit = (product) => {
        setEditingId(product.id);
        setForm({ name: product.name, price: String(product.price), image: product.image, description: product.description, category: product.category });
    };

    const onDelete = async (id) => {
        if (!confirm("Delete this product?")) return;
        try {
            setError("");
            await deleteProduct(id);
            setProducts(products.filter((p) => p.id !== id));
            setSuccess("Product deleted successfully!");
            if (editingId === id) resetForm();
            setTimeout(() => setSuccess(""), 3000);
        } catch (e) {
            setError(e?.response?.data?.message || "Delete failed. Make sure you're logged in as admin.");
        }
    };

    const categories = ["fruits", "vegetables", "dairy", "bakery"];

    const productsByCategory = useMemo(() => {
        const map = { fruits: [], vegetables: [], dairy: [], bakery: [] };
        for (const p of products) {
            if (map[p.category]) map[p.category].push(p);
        }
        return map;
    }, [products]);

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const isAdmin = user.role === "admin";

    if (!isAdmin) {
        return (
            <Container className="my-5">
                <Alert variant="warning">
                    <h4>Access Denied</h4>
                    <p>You must be logged in as an admin to access this page.</p>
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="my-5">
            {error && <Alert variant="danger" onClose={() => setError("")} dismissible>{error}</Alert>}
            {success && <Alert variant="success" onClose={() => setSuccess("")} dismissible>{success}</Alert>}
            <Row>
                <Col lg={5} className="mb-4">
                    <Card>
                        <Card.Body>
                            <h4 className="mb-3">{editingId ? "Edit Product" : "Add Product"}</h4>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-2">
                                    <Form.Label>Product Name</Form.Label>
                                    <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="e.g., Fresh Apples" />
                                </Form.Group>
                                <Row>
                                    <Col md={6} className="mb-2">
                                        <Form.Label>Price (₹)</Form.Label>
                                        <Form.Control name="price" value={form.price} onChange={handleChange} placeholder="e.g., 120" />
                                    </Col>
                                    <Col md={6} className="mb-2">
                                        <Form.Label>Category</Form.Label>
                                        <Form.Select name="category" value={form.category} onChange={handleChange}>
                                            {categories.map((c) => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </Form.Select>
                                    </Col>
                                </Row>
                                <Form.Group className="mb-2">
                                    <Form.Label>Image (public path)</Form.Label>
                                    <Form.Control name="image" value={form.image} onChange={handleChange} placeholder="/apple_image.png" />
                                    <Form.Text className="text-muted">Use images from the public folder (start with /). Example: /apple_image.png</Form.Text>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control as="textarea" rows={3} name="description" value={form.description} onChange={handleChange} placeholder="Short description" />
                                </Form.Group>
                                <div className="d-flex gap-2">
                                    <Button type="submit" variant="primary">{editingId ? "Save Changes" : "Add Product"}</Button>
                                    {editingId && (
                                        <Button variant="secondary" onClick={resetForm}>Cancel</Button>
                                    )}
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={7}>
                    <Card>
                        <Card.Body>
                            <h4 className="mb-3">Manage Products</h4>
                            {loading ? (
                                <div className="text-center py-5">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            ) : (
                                <>
                            <Table responsive hover>
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((p) => (
                                        <tr key={p.id}>
                                            <td>
                                                <div style={{ width: "50px", height: "50px", overflow: "hidden", borderRadius: "6px" }}>
                                                    <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { e.target.style.display = "none"; e.target.parentElement.innerHTML = "🖼️"; }} />
                                                </div>
                                            </td>
                                            <td>{p.name}</td>
                                            <td><Badge bg="secondary" className="text-uppercase">{p.category}</Badge></td>
                                            <td>₹{p.price}</td>
                                            <td>
                                                <Button size="sm" variant="outline-primary" className="me-2" onClick={() => onEdit(p)}>Edit</Button>
                                                <Button size="sm" variant="outline-danger" onClick={() => onDelete(p.id)}>Delete</Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            <div className="mt-3">
                                <h6 className="mb-2">Products by Category</h6>
                                {categories.map((c) => (
                                    <div key={c} className="mb-1 small">
                                        <Badge bg="light" text="dark" className="me-2 text-uppercase">{c}</Badge>
                                        {productsByCategory[c]?.length || 0} items
                                    </div>
                                ))}
                            </div>
                                </>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}


