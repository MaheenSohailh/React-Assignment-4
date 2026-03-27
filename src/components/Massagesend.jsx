import React, { useRef, useEffect } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MapImg from "../assets/map.png";

gsap.registerPlugin(ScrollTrigger);

function Massagesend() {
  const formRef = useRef(null);

  useEffect(() => {
    const inputs = formRef.current.querySelectorAll(".animate-item");

    gsap.set(inputs, { y: 50, opacity: 0 });

    inputs.forEach((input, i) => {
      gsap.to(input, {
        scrollTrigger: {
          trigger: input,
          start: "top 90%",
          toggleActions: "play none none reset",
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: i * 0.15,
        ease: "power3.out",
      });
    });
  }, []);

  return (
    <Container
      fluid
      className="py-5 d-flex justify-content-center align-items-center my-5"
      style={{
        backgroundImage: `url(${MapImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div
        className="px-4 px-md-5 py-2 py-md-4 rounded"
        style={{
          backgroundColor: "rgba(0,0,0,0.9)",
          color: "#fff",
          zIndex: 2,
          maxWidth: "700px",
          width: "100%",
        }}
        ref={formRef}
      >
        <h2
          className="display-6 fw-bold mb-3 text-center animate-item"
          style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}
        >
          Drop Us a Line
        </h2>

        <Form>
          <Row className="mb-3">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Label className="animate-item">Full Name *</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your full name"
                required
                className="animate-item"
              />
            </Col>
            <Col md={6}>
              <Form.Label className="animate-item">Email Address *</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                required
                className="animate-item"
              />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Label className="animate-item">Phone Number *</Form.Label>
              <Form.Control
                type="tel"
                placeholder="Enter your phone number"
                required
                className="animate-item"
              />
            </Col>
            <Col md={6}>
              <Form.Label className="animate-item">Choose an Option *</Form.Label>
              <Form.Select required className="animate-item">
                <option value="">Select an option</option>
                <option value="general">General Inquiry</option>
                <option value="support">Customer Support</option>
                <option value="feedback">Feedback</option>
              </Form.Select>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label className="animate-item">Type Message *</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Your message..."
              required
              className="animate-item"
            />
          </Form.Group>

          <div className="text-center">
            <Button
              type="submit"
              className="btn border-0 px-4 py-2 animate-item animate__animated 
              animate__tada animate__infinite animate__slower" style={{ backgroundColor: `var(--btn-color)` }}
            >
              Send Message
            </Button>
          </div>
        </Form>

        <style>{`
       .form-control,
  .form-select,
  textarea {
    background-color: #000;
    color: #fff;
    border: none;
    transition: all 0.3s ease;
  }

  .form-control:focus, 
  .form-select:focus, 
  textarea:focus {
    box-shadow: 0 0 8px var(--btn-color); 
    background-color: #000;
    color: #fff;
  }

  @media(max-width:768px){
    .display-6 { font-size: 1.75rem !important; }
  }
        `}</style>
      </div>
    </Container>
  );
}

export default Massagesend;