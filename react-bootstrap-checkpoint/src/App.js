// Main App Component
import React from "react";

// Import React-Bootstrap components
import {
  Navbar,
  Container,
  Nav,
  Card,
  Button,
  Row,
  Col,
  Form,
  Alert,
} from "react-bootstrap";

function App() {
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">React Checkpoint</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Cards</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ================= MAIN CONTENT ================= */}
      <div className="App" style={{ padding: "30px" }}>
        {/* Heading */}
        <h1 className="text-center mb-4">
          Welcome to My First React + Bootstrap App
        </h1>

        {/* Alert (bonus innovation) */}
        <Alert variant="info" className="text-center">
          This project demonstrates React basics with React-Bootstrap
          components.
        </Alert>

        {/* ================= CARDS ================= */}
        <Row className="mb-5">
          {/* Card 1 */}
          <Col md={4}>
            <Card
              style={{
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/300x150"
              />
              <Card.Body>
                <Card.Title>React Basics</Card.Title>
                <Card.Text>
                  Learn how components, JSX and props work together.
                </Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2 */}
          <Col md={4}>
            <Card
              style={{
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/300x150"
              />
              <Card.Body>
                <Card.Title>Bootstrap UI</Card.Title>
                <Card.Text>
                  Build responsive and modern interfaces easily.
                </Card.Text>
                <Button variant="success">Discover</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col md={4}>
            <Card
              style={{
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                transition: "transform 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <Card.Img
                variant="top"
                src="https://via.placeholder.com/300x150"
              />
              <Card.Body>
                <Card.Title>Forms & UX</Card.Title>
                <Card.Text>
                  Collect user data using clean Bootstrap forms.
                </Card.Text>
                <Button variant="warning">Explore</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ================= FORM ================= */}
        <h2 className="mb-3">Contact Us</h2>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control type="text" placeholder="Enter your name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter your email" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} />
          </Form.Group>

          <Button variant="dark" type="submit">
            Send Message
          </Button>
        </Form>
      </div>
    </>
  );
}

export default App;
