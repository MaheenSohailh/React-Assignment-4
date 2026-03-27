import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Col, Card, Accordion } from "react-bootstrap";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  TruckIcon,
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";
import useScrollAnimation from "../hooks/useScrollAnimation";

import deliver from "../assets/delivery.webp";
import Payment from "../assets/payment.webp";
import Support from "../assets/support.webp";

import { Link } from "react-router-dom";
import Service from "../assets/Services.webp";

// ///// Related Products /////
import wallet from "../assets/item4.png";
import Watch from "../assets/item8.jpg";
import Headphones from "../assets/item7.png";
import shorts from "../assets/item6.png";
import appliance from "../assets/appliance.jpg";

gsap.registerPlugin(ScrollTrigger);

function Services() {
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      gsap.from(card, {
        y: 80,
        duration: 0.8,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
        },
      });
    });

  }, []);

  const handleHover = (card, icon) => {
    gsap.to(card, {
      backgroundColor: "black",
      color: "#fff",
      y: -10,
      duration: 0.3,
    });

    gsap.to(icon, {
      y: -8,
      scale: 1.2,
      duration: 0.3,
    });
  };

  const handleLeave = (card, icon) => {
    gsap.to(card, {
      backgroundColor: "#fff",
      color: "#000",
      y: 0,
      duration: 0.3,
    });

    gsap.to(icon, {
      y: 0,
      scale: 1,
      duration: 0.3,
    });
  };

  const services = [
    {
      title: "Fast Delivery",
      text: "We deliver products quickly and safely.",
      icon: TruckIcon,
      img: deliver,
    },
    {
      title: "Secure Payment",
      text: "100% secure and encrypted transactions.",
      icon: ShieldCheckIcon,
      img: Payment,
    },
    {
      title: "24/7 Support",
      text: "Our team is available anytime for you.",
      icon: ChatBubbleLeftRightIcon,
      img: Support,
    },
  ];

  //   ///// faqs /////
  const faqs = [
    {
      question: "How fast is the delivery?",
      answer: "We deliver products worldwide in 3-7 business days depending on your location.",
    },
    {
      question: "Is payment secure?",
      answer: "Yes, all transactions are 100% encrypted and secure via trusted gateways.",
    },
    {
      question: "Do you provide customer support?",
      answer: "Absolutely! Our support team is available 24/7 via chat, email, and phone.",
    },
    {
      question: "Can I return or exchange products?",
      answer: "Yes, we offer a hassle-free return/exchange policy within 14 days of purchase.",
    },
  ];
  ///// faqs  animation  gsap /// 
  const [product] = useState(null);
  const faqRef = useRef(null);
  useScrollAnimation(faqRef, { scale: 0.7, y: 50, opacity: 0 }, [product]);

  //  //// Related Products gsap ////
  const relatedRef = useRef(null);
  useScrollAnimation(relatedRef, { scale: 0.8, y: 50, opacity: 0 }, [product]);

  const relatedProducts = [
    { name: "Leather wallet", img: wallet, price: "$10.00 - $20.00" },
    { name: "Stylish Watch", img: Watch, price: "$50.00 - $60.00" },
    { name: "Modern Headphones", img: Headphones, price: "$70.00 - $80.00" },
    { name: "Jeans shorts", img: shorts, price: "$20.00 - $30.00" },
    { name: "Xiaomi Redmi 8 Original", img: appliance, price: "$36.00 - $40.00" },
  ];

  return (
    <div className="container">
      {/* //////  background image /// */}
      <div className="container pt-5">
        <div className="card border-0 text-white mt-5 mt-md-0">
          <img
            src={Service}
            className="card-img"
            alt="Our Premium Services"
            style={{
              filter: "brightness(50%)",
              objectFit: "cover",
              height: "300px",
            }}
          />
          <div className="card-img-overlay d-flex flex-column justify-content-center text-center text-md-start px-3 px-md-5">
            <h5 className="card-title display-6 fw-bold mb-3 animate__animated animate__bounceInDown">
              Our Premium Services
            </h5>
            <p className="card-text fs-6 fs-md-5 mb-3">
              We deliver top-notch shopping experience with fast delivery, secure payments,
              and 24/7 customer support. Explore a wide range of products crafted with quality and style in mind.
              Join our community of happy customers and enjoy exclusive deals today!
            </p>
            <div className="text-center text-md-start">
              <Link
                to="/Services"
                className="btn btn-danger border-0 text-white px-4 py-2 animate__animated animate__backInUp"
                style={{ backgroundColor: `var(--btn-color)` }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/*  services card */}
      <Container className="py-5 mt-5">
        <Row className="mb-5">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <Col md={4} sm={12} key={index} className="mb-4">
                <Card
                  ref={(el) => (cardsRef.current[index] = el)}
                  className="shadow service-card overflow-hidden"
                  onMouseEnter={(e) =>
                    handleHover(
                      e.currentTarget,
                      e.currentTarget.querySelector(".service-icon-wrapper")
                    )
                  }
                  onMouseLeave={(e) =>
                    handleLeave(
                      e.currentTarget,
                      e.currentTarget.querySelector(".service-icon-wrapper")
                    )
                  }
                  style={{ transition: "0.3s ease", cursor: "pointer" }}
                >
                  <div className="overflow-hidden">
                    <Card.Img
                      variant="top"
                      src={item.img}
                      className="service-img"
                      style={{ height: "200px", objectFit: "cover", transition: "0.5s" }}
                    />
                  </div>
                  <Card.Body className="text-center">
                    {/* Icon wrapper */}
                    <div className="service-icon-wrapper d-inline-flex align-items-center justify-content-center mb-3">
                      <Icon className="service-icon" style={{ width: "40px", color: `var(--text-shadow-color)` }} />
                    </div>
                    <Card.Title>{item.title}</Card.Title>
                    <Card.Text>{item.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>

        {/* CSS */}
        <style>{`
    .service-card:hover .service-img {
      transform: scale(1.1);
    }

    /* Icon wrapper hover effect */
    .service-icon-wrapper {
      padding: 3px;
      border-radius: 50%;
      background-color: transparent;
      transition: all 0.3s ease;
      margin: 0 auto;
    }

    .service-card:hover .service-icon-wrapper {
      background-color: #fff; 
    }

    .service-icon-wrapper .service-icon {
      transition: all 0.3s ease;
    }


  `}</style>

      </Container>

      {/* faqs */}
      <Container ref={faqRef} className="py-5">
        <h2 className="display-6 fw-bold text-center mb-4" style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}>
          Frequently Asked Questions
        </h2>
        <p className="text-center mb-5 fs-6 fs-md-5">
          Here are some common questions from our customers. Click to expand each item.
        </p>
        <Accordion>
          {faqs.map((faq, idx) => (
            <Accordion.Item
              eventKey={idx.toString()}
              key={idx}
              className="mb-3 shadow-sm rounded custom-accordion-item"
            >
              <Accordion.Header>
                {faq.question}
              </Accordion.Header>

              <Accordion.Body>
                {faq.answer}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>

        {/* CSS for hover animation */}
        <style>{`
 /* Accordion Item */
.custom-accordion-item {
  overflow: hidden;
  background-color: var(--primary-color) !important;
  color: #fff !important;
  transition: all 0.3s ease;
  border: none ;
}

.custom-accordion-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 15px rgba(0,0,0,0.2);
}

/* Header Button */
.accordion-button {
  background-color: var(--primary-color) !important;
  color: #fff !important;
}

/* When Open */
.accordion-button:not(.collapsed) {
  background-color: var(--primary-dark) !important;
  color: #fff !important;
}

/* Body */
.accordion-body {
  background-color: #000 !important;
  color: #fff !important;
}
`}</style>
      </Container>

      {/* Related Products */}
      <div ref={relatedRef} className="my-5 rounded shadow p-4">
        <h2 className="mb-4 fw-bold display-5" style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}>
          Related Products
        </h2>
        <div className="marquee-container">
          <div className="marquee-track d-flex">
            {[...relatedProducts, ...relatedProducts].map((item, idx) => (
              <div key={idx} className="card border-0 shadow-sm me-3" style={{ width: "180px", flexShrink: 0 }}>
                <img src={item.img} alt={item.name} className="card-img-top p-2" style={{ height: "130px", objectFit: "cover" }} />
                <div className="card-body p-2">
                  <p className="card-title small fw-medium mb-1">{item.name}</p>
                  <p className="card-text text-muted small mb-0">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default Services;