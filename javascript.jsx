import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { LinkContainer } from "react-router-bootstrap";

const Header = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    window.location.href = "/login";
  };

  return (
    <Navbar bg="success" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>KrishiConnect</Navbar.Brand>
        </LinkContainer>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <LinkContainer to="/">
              <Nav.Link>Home</Nav.Link>
            </LinkContainer>

            {userInfo ? (
              <NavDropdown title={userInfo.name} id="username">
                <LinkContainer
                  to={
                    userInfo.role === "farmer"
                      ? "/farmer/dashboard"
                      : "/buyer/dashboard"
                  }
                >
                  <NavDropdown.Item>Dashboard</NavDropdown.Item>
                </LinkContainer>
                <NavDropdown.Item onClick={logoutHandler}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <LinkContainer to="/login">
                <Nav.Link>Login</Nav.Link>
              </LinkContainer>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};




import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, Container } from 'react-bootstrap';
import axios from 'axios';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (search = '') => {
    try {
      const { data } = await axios.get(`/api/products?search=${search}&limit=8`);
      setProducts(data.products);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const searchHandler = (e) => {
    e.preventDefault();
    fetchProducts(searchTerm);
  };

  return (
    <Container>
      <div className="text-center mb-5">
        <h1 className="display-4 text-success">Welcome to KrishiConnect</h1>
        <p className="lead">Connecting Farmers Directly to Buyers</p>
        
        <Form onSubmit={searchHandler} className="mt-4">
          <Row className="justify-content-center">
            <Col md={6}>
              <Form.Group>
                <Form.Control
                  type="text"
                  placeholder="Search for vegetables, fruits, grains..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={2}>
              <Button type="submit" variant="success" className="w-100">
                Search
              </Button>
            </Col>
          </Row>
        </Form>
      </div>

      <h2 className="mb-4">Featured Products</h2>
      
      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <Row>
          {products.map((product) => (
            <Col key={product._id} sm={12} md={6} lg={3} className="mb-4">
              <Card className="h-100">
                <Card.Img 
                  variant="top" 
                  src={product.images?.[0] || '/images/default-product.jpg'} 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text className="flex-grow-1">
                    {product.description.substring(0, 100)}...
                  </Card.Text>
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="h5 text-success mb-0">₹{product.price}/{product.unit}</span>
                      <Button variant="success" size="sm">
                        View Details
                      </Button>
                    </div>
                    <small className="text-muted">
                      From: {product.farmer?.name} • {product.location?.city}
                    </small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default HomePage;
