import { Container, Row, Col, Card, Button, Badge, Alert, Form } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, createProduct, deleteProduct, updateProduct } from "../api/products";
import { useEffect, useState } from "react";

export function AllProducts() {
    const { addToCart } = useCart();
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get("search") || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const adminMode = localStorage.getItem("adminMode") === "1";
    const isAdmin = (user?.role === "admin") && adminMode;
    const [adding, setAdding] = useState(false);
    const [addForm, setAddForm] = useState({ name: "", price: "", image: "", description: "", category: "fruits" });
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ name: "", price: "", image: "", description: "", category: "fruits" });

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true);
                const data = await fetchProducts({ 
                    search: searchTerm || null 
                });
                setProducts(data);
            } catch (e) {
                console.error("Failed to load products", e);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [searchTerm]);

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    const onAddProduct = async (e) => {
        e.preventDefault();
        try {
            const priceNumber = Number(addForm.price);
            if (!addForm.name || !addForm.image || !addForm.description || !addForm.category || Number.isNaN(priceNumber)) return;
            const newProduct = await createProduct({ ...addForm, price: priceNumber });
            setProducts([...products, newProduct]);
            setAddForm({ name: "", price: "", image: "", description: "", category: "fruits" });
            setAdding(false);
        } catch (e) {
            alert(e?.response?.data?.message || "Failed to add product (admin only)");
        }
    };

    const onDeleteProduct = async (id) => {
        if (!confirm("Delete this product?")) return;
        try {
            await deleteProduct(id);
            setProducts(products.filter(p => p.id !== id));
            if (editingId === id) {
                setEditingId(null);
                setEditForm({ name: "", price: "", image: "", description: "", category: "fruits" });
            }
        } catch (e) {
            alert(e?.response?.data?.message || "Failed to delete (admin only)");
        }
    };

    const onEditStart = (product) => {
        setAdding(false);
        setEditingId(product.id);
        setEditForm({
            name: product.name,
            price: String(product.price),
            image: product.image,
            description: product.description,
            category: product.category || "fruits"
        });
    };

    const onEditCancel = () => {
        setEditingId(null);
        setEditForm({ name: "", price: "", image: "", description: "", category: "fruits" });
    };

    const onUpdateProduct = async (e) => {
        e.preventDefault();
        if (!editingId) return;
        try {
            const priceNumber = Number(editForm.price);
            if (!editForm.name || !editForm.image || !editForm.description || !editForm.category || Number.isNaN(priceNumber)) return;
            const updated = await updateProduct(editingId, { ...editForm, price: priceNumber });
            setProducts(products.map(p => p.id === editingId ? updated : p));
            setEditingId(null);
            setEditForm({ name: "", price: "", image: "", description: "", category: "fruits" });
        } catch (e) {
            alert(e?.response?.data?.message || "Failed to update (admin only)");
        }
    };

    return (
        <Container className="my-5">
            <h2 className="mb-4">All Products</h2>
            
            {searchTerm && (
                <div className="mb-3">
                    <Alert variant="info" className="d-inline-block">
                        Search results for: <strong>"{searchTerm}"</strong> ({products.length} found)
                    </Alert>
                </div>
            )}

            {isAdmin && (
                <Card className="mb-4">
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Admin Panel</h5>
                            <div className="d-flex gap-2">
                                <Button variant={adding ? "secondary" : "primary"} onClick={() => setAdding(!adding)}>
                                    {adding ? "Cancel" : "Add Product"}
                                </Button>
                            </div>
                        </div>
                        {adding && !editingId && (
                            <Form onSubmit={onAddProduct}>
                                <Row className="g-2">
                                    <Col md={3}><Form.Control placeholder="Name" value={addForm.name} onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} /></Col>
                                    <Col md={2}><Form.Control placeholder="Price" value={addForm.price} onChange={(e) => setAddForm({ ...addForm, price: e.target.value })} /></Col>
                                    <Col md={2}>
                                        <Form.Select value={addForm.category} onChange={(e) => setAddForm({ ...addForm, category: e.target.value })}>
                                            <option value="fruits">fruits</option>
                                            <option value="vegetables">vegetables</option>
                                            <option value="dairy">dairy</option>
                                            <option value="bakery">bakery</option>
                                        </Form.Select>
                                    </Col>
                                    <Col md={3}><Form.Control placeholder="Image (/apple_image.png)" value={addForm.image} onChange={(e) => setAddForm({ ...addForm, image: e.target.value })} /></Col>
                                    <Col md={12} className="mt-2"><Form.Control placeholder="Description" value={addForm.description} onChange={(e) => setAddForm({ ...addForm, description: e.target.value })} /></Col>
                                    <Col md={12} className="mt-2"><Button type="submit" variant="success">Save Product</Button></Col>
                                </Row>
                            </Form>
                        )}
                        {isAdmin && editingId && (
                            <>
                                <div className="mt-3 mb-2"><Badge bg="warning" text="dark">Editing product #{editingId}</Badge></div>
                                <Form onSubmit={onUpdateProduct}>
                                    <Row className="g-2">
                                        <Col md={3}><Form.Control placeholder="Name" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></Col>
                                        <Col md={2}><Form.Control placeholder="Price" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} /></Col>
                                        <Col md={2}>
                                            <Form.Select value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>
                                                <option value="fruits">fruits</option>
                                                <option value="vegetables">vegetables</option>
                                                <option value="dairy">dairy</option>
                                                <option value="bakery">bakery</option>
                                            </Form.Select>
                                        </Col>
                                        <Col md={3}><Form.Control placeholder="Image (/apple_image.png)" value={editForm.image} onChange={(e) => setEditForm({ ...editForm, image: e.target.value })} /></Col>
                                        <Col md={12} className="mt-2"><Form.Control placeholder="Description" value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} /></Col>
                                        <Col md={12} className="mt-2 d-flex gap-2">
                                            <Button type="submit" variant="primary">Save Changes</Button>
                                            <Button type="button" variant="secondary" onClick={onEditCancel}>Cancel</Button>
                                        </Col>
                                    </Row>
                                </Form>
                            </>
                        )}
                        <div className="small text-muted mt-2">Tip: Toggle admin mode by choosing Admin on login.</div>
                    </Card.Body>
                </Card>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-5">
                    <div className="display-1 mb-3">🔍</div>
                    <h3>No products found</h3>
                    <p>Try searching with different keywords or browse categories</p>
                </div>
            ) : (
                <Row>
                    {products.map((product) => (
                        <Col md={3} sm={6} className="mb-4" key={product.id}>
                            <Card className="h-100 shadow-sm">
                                <div style={{ height: "200px", overflow: "hidden" }}>
                                    <img 
                                        src={product.image} 
                                        alt={product.name}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                            const fallback = document.createElement("div");
                                            fallback.style.cssText = "width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:4rem;background:#f0f0f0";
                                            fallback.textContent = "🛒";
                                            e.target.parentNode.appendChild(fallback);
                                        }}
                                    />
                                </div>
                                <Card.Body className="text-center">
                                    <Card.Title>{product.name}</Card.Title>
                                    <Card.Text className="text-muted small">{product.description}</Card.Text>
                                    <div className="mb-3">
                                        <Badge bg="success" className="fs-6">₹{product.price}</Badge>
                                    </div>
                                    {isAdmin ? (
                                        <div className="d-grid gap-2">
                                            <Button variant="outline-primary" onClick={() => onEditStart(product)}>Edit</Button>
                                            <Button variant="outline-danger" onClick={() => onDeleteProduct(product.id)}>Delete</Button>
                                        </div>
                                    ) : (
                                        <Button 
                                            variant="primary" 
                                            onClick={() => handleAddToCart(product)}
                                            className="w-100"
                                        >
                                            Add to Cart
                                        </Button>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}
