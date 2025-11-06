import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Form, Modal, Button } from "react-bootstrap";

function Home() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("");
  const [category, setCategory] = useState("Todos");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(filter.toLowerCase()) &&
      (category === "Todos" || p.category === category)
  );

  const featured = products.slice(0, 3);

  const handleShow = (product) => {
    setSelectedProduct(product);
    setShow(true);
  };

  const handleClose = () => setShow(false);

  return (
    <Container className="py-5">

      {/* 🔹 TÍTULO Y BÚSQUEDA */}
      <div className="text-center mb-4">
        <h1 className="fw-bold text-primary mb-3">🛒 KeStore Catalog</h1>
        <p className="text-secondary">Explora nuestros productos destacados</p>

        <Form className="w-50 mx-auto mt-4 mb-3">
          <Form.Control
            type="text"
            placeholder="Buscar producto..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </Form>
      </div>

      {/* 🔹 BOTONES DE FILTRO */}
      <div className="text-center mb-5">
        <button type="button" className="btn btn-outline-primary me-2" onClick={() => setCategory("Todos")}>Todos</button>
        <button type="button" className="btn btn-outline-success me-2" onClick={() => setCategory("men's clothing")}>Hombres</button>
        <button type="button" className="btn btn-outline-warning me-2" onClick={() => setCategory("women's clothing")}>Mujeres</button>
        <button type="button" className="btn btn-outline-info me-2" onClick={() => setCategory("electronics")}>Electrónica</button>
        <button type="button" className="btn btn-outline-danger me-2" onClick={() => setCategory("jewelery")}>Joyería</button>
      </div>

      {/* 🔹 CARRUSEL */}
      {featured.length > 0 && (
        <div id="carouselExampleIndicators" className="carousel slide mb-5" data-bs-ride="carousel" data-bs-interval="4000" data-bs-pause="hover">
          <div className="carousel-inner rounded-4 shadow-lg">
            {featured.map((item, index) => (
              <div
                key={item.id}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <img
                  src={item.image}
                  className="d-block w-100"
                  alt={item.title}
                  style={{ height: "400px", objectFit: "contain", background: "#f8f9fa" }}
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded-3 p-3">
                  <h5>{item.title}</h5>
                  <p>{item.description.substring(0, 100)}...</p>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>
      )}

      {/* 🔹 CATÁLOGO */}
      <Row>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <Col lg={3} md={4} sm={6} xs={12} key={p.id} className="mb-4 d-flex">
              <Card className="h-100 shadow-sm border-0 flex-fill">
                <div
                  className="text-center bg-light"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleShow(p)}
                >
                  <Card.Img
                    variant="top"
                    src={p.image}
                    alt={p.title}
                    style={{ height: "220px", objectFit: "contain", padding: "20px" }}
                  />
                </div>
                <Card.Body>
                  <Card.Title className="fs-6 fw-bold">{p.title}</Card.Title>
                  <Card.Text className="text-success fw-bold">${p.price}</Card.Text>
                  <button className="btn btn-primary w-100" onClick={() => handleShow(p)}>Ver detalles</button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center text-muted">No hay productos disponibles 😢</p>
        )}
      </Row>

      {/* 🔹 MODAL DE DETALLES */}
      {selectedProduct && (
        <Modal show={show} onHide={handleClose} centered size="lg">
          <Modal.Header closeButton>
            <Modal.Title>{selectedProduct.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="img-fluid mb-3"
              style={{ maxHeight: "300px", objectFit: "contain" }}
            />
            <p className="text-muted">{selectedProduct.description}</p>
            <h4 className="text-success fw-bold mt-3">${selectedProduct.price}</h4>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Cerrar</Button>
            <Button variant="primary">Añadir al carrito</Button>
          </Modal.Footer>
        </Modal>
      )}
    </Container>
  );
}

export default Home;
