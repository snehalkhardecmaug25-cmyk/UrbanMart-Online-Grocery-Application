import React, { useState } from "react";
import { Navbar, Nav, Container, Form, FormControl, Button, Badge, Dropdown } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export function Navigationbar() {
    const [expanded, setExpanded] = useState(false);
    const { getTotalItems } = useCart();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const adminMode = localStorage.getItem("adminMode") === "1";
    const isAdmin = (user?.role === "admin") && adminMode;

    const handleSearch = (e) => {
        e.preventDefault();
        const searchTerm = e.target.search.value.trim();
        if (searchTerm) {
            navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
            e.target.search.value = "";
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <Navbar
            expanded={expanded}
            expand="md"
            bg="white"
            variant="light"
            className="border-bottom py-3"
            fixed="top"
        >
            <Container>
                <Navbar.Brand as={Link} to="/">
                    <span style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#615fff" }}>
                        🛒 Urban Mart
                    </span>
                </Navbar.Brand>

                <Navbar.Toggle
                    aria-controls="main-navbar"
                    onClick={() => setExpanded(expanded ? false : "expanded")}
                />

                <Navbar.Collapse id="main-navbar">
                    <Nav className="me-auto align-items-center">
                        <LinkContainer to="/">
                            <Nav.Link>Home</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/products">
                            <Nav.Link>All Products</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/about-us">
                            <Nav.Link>About</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/contact-us">
                            <Nav.Link>Contact</Nav.Link>
                        </LinkContainer>
                    </Nav>

                    <Form 
                        className="d-none d-lg-flex align-items-center border rounded-pill px-3 me-3" 
                        style={{ minWidth: 220 }}
                        onSubmit={handleSearch}
                    >
                        <FormControl
                            type="search"
                            name="search"
                            placeholder="Search products"
                            className="border-0 bg-transparent py-1"
                        />
                        <button type="submit" style={{ border: "none", background: "none", cursor: "pointer", padding: 0 }}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M10.836 10.615 15 14.695" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                <path clipRule="evenodd" d="M9.141 11.738c2.729-1.136 4.001-4.224 2.841-6.898S7.67.921 4.942 2.057C2.211 3.193.94 6.281 2.1 8.955s4.312 3.92 7.041 2.783" stroke="#7A7B7D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </Form>

                    <Form 
                        className="d-lg-none w-100 my-2" 
                        onSubmit={handleSearch}
                    >
                        <FormControl
                            type="search"
                            name="search"
                            placeholder="Search products"
                            className="border rounded-pill px-3"
                        />
                    </Form>

                    {/* Cart icon */}
                    <Link to="/cart" className="position-relative d-flex align-items-center me-3" style={{ cursor: "pointer", textDecoration: "none" }}>
                        <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                            <path d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0" stroke="#615fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {getTotalItems() > 0 && (
                            <Badge bg="primary" pill className="position-absolute top-0 start-100 translate-middle px-2">
                                {getTotalItems()}
                            </Badge>
                        )}
                    </Link>

                    {user ? (
                        <Dropdown align="end">
                            <Dropdown.Toggle variant="outline-primary" id="dropdown-account">
                                {user.name || user.email}
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <Dropdown.Item as={Link} to="/account">My Account</Dropdown.Item>
                                {!isAdmin && (
                                    <Dropdown.Item as={Link} to="/orders/my">My Orders</Dropdown.Item>
                                )}
                                <Dropdown.Divider />
                                <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    ) : (
                        <LinkContainer to="/login">
                            <Button variant="primary" className="px-4 rounded-pill ms-2">
                                Login
                            </Button>
                        </LinkContainer>
                    )}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
