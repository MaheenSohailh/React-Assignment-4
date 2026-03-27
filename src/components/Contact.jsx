import React, { useLayoutEffect, useRef, useContext } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import Massagesend from "./Massagesend";
import Video from "../assets/dealvideo.mp4";
import need from "../assets/need.mp4"
import { ThemeContext } from "../hooks/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
    const heroRef = useRef(null);
    const cardsRef = useRef([]);
    const formRef = useRef(null);
    const mapRef = useRef(null);
    const socialRef = useRef(null);
    const helpRef = useRef(null);
    const videoRef = useRef(null);
    const { theme } = useContext(ThemeContext);

    useLayoutEffect(() => {
        let ctx = gsap.context(() => {

            // HERO
            gsap.from(heroRef.current, {
                scale: 1.1,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            });

            // CARDS
            cardsRef.current.forEach((card) => {
                if (!card) return;
                gsap.from(card, {
                    y: 120,
                    opacity: 0,
                    duration: 1,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none none",
                    },
                });
            });

            // FORM
            gsap.from(formRef.current, {
                x: -120,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: formRef.current,
                    start: "top 85%",
                },
            });

            // video
            gsap.from(videoRef.current, {
                x: 120,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: videoRef.current,
                    start: "top 85%",
                },
            });

            // MAP
            gsap.from(mapRef.current, {
                scale: 0.9,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: mapRef.current,
                    start: "top 85%",
                },
            });

            // SOCIAL
            gsap.from(socialRef.current, {
                y: 80,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: socialRef.current,
                    start: "top 85%",
                },
            });

            // help
            gsap.from(helpRef.current, {
                scale: 0.8,
                opacity: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: helpRef.current,
                    start: "top 85%",
                },
            });
            cardsRef.current.forEach((card) => {
                if (!card) return;

                card.addEventListener("mousemove", (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * 5;
                    const rotateY = ((x - centerX) / centerX) * 5;

                    card.style.transform = `scale(1.08) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
                });

                card.addEventListener("mouseleave", () => {
                    card.style.transform = `scale(1) rotateX(0deg) rotateY(0deg)`;
                });
            });
        });

        ScrollTrigger.refresh();
        return () => ctx.revert();
    }, []);

    return (
        <div>

            {/* Contact Section */}
            <section
                ref={heroRef}
                className="text-center py-5 text-white mt-5"
                style={{
                    background:
                        theme === "red"
                            ? "linear-gradient(to right, #ff0000, #000)"
                            : theme === "blue"
                                ? "linear-gradient(to right, #007bff, #000)"
                                : "linear-gradient(to right, #ff7f00, #000)",
                }}
            >
                <Container>
                    <h1
                        className="display-4 fw-bold"
                        style={{ textShadow: "3px 4px 6px var(--text-shadow-color)" }}
                    >
                        Contact Us
                    </h1>
                    <p className="mt-3">We are here to help you anytime.</p>
                </Container>
            </section>

            {/* Contact Cards */}
            <section className="py-5 mt-5">
                <Container>
                    <Row className="g-4">
                        {[
                            { icon: <FaMapMarkerAlt size={30} />, title: "Address", text: "Karachi, Pakistan" },
                            { icon: <FaPhoneAlt size={30} />, title: "Phone", text: "+92 300 1234567" },
                            { icon: <FaEnvelope size={30} />, title: "Email", text: "info@shopping.com" },
                        ].map((item, i) => (
                            <Col md={4} key={i}>
                                <Card
                                    ref={(el) => (cardsRef.current[i] = el)}
                                    className="shadow-lg text-center p-4 contact-card"
                                >
                                    <div className="mb-3" style={{ color: `var(--text-shadow-color)` }}>{item.icon}</div>
                                    <h4>{item.title}</h4>
                                    <p>{item.text}</p>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Contact Form */}
            <section className="py-0 py-md-5">
                <Container>
                    <Row>
                        <Col ref={formRef}>
                            <Massagesend />
                        </Col>

                        {/* video */}
                        <Col md={6} className="d-flex justify-content-center align-items-center">
                            <div ref={videoRef} className="image-wrapper">
                                <video
                                    src={Video}
                                    alt="contact"
                                    className="img-fluid rounded shadow"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Map */}
            <section ref={mapRef}>
                <iframe
                    title="map"
                    src="https://maps.google.com/maps?q=karachi&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="400"
                    style={{ border: 0 }}
                    loading="lazy"
                ></iframe>
            </section>

            {/* Social */}
            <section ref={socialRef} className="py-5 text-center bg-dark text-white">
                <Container>
                    <h2 style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}>
                        Follow Us
                    </h2>

                    <div className="d-flex justify-content-center gap-4 fs-3 mt-4 social-icons">

                        <a href="https://www.facebook.com/profile.php?id=61582820594664" target="_blank" rel="noopener noreferrer">
                            <FaFacebook />
                        </a>

                        <a href="https://www.instagram.com/mahi_queen_3686/" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                        </a>

                        <a href="https://www.youtube.com/@MaheenSohail-o3o" target="_blank" rel="noopener noreferrer">
                            <FaYoutube />
                        </a>

                        <a href="https://www.linkedin.com/in/maheen-sohail-327b49360/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn />
                        </a>

                    </div>
                </Container>
            </section>

            {/* help */}
            <section
                ref={helpRef}
                className="py-5 text-center text-white bg-white position-relative"
                style={{ overflow: "hidden" }}
            >
                {/* Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 100,
                        objectFit: "cover",
                        zIndex: 0,
                    }}
                >
                    <source src={need} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Overlay */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        zIndex: 1,
                    }}
                ></div>

                {/* Content */}
                <Container style={{ position: "relative", zIndex: 2 }}>
                    <h2 className="text-dark" style={{ textShadow: "3px 4px 6px black" }}>Need Help?</h2>
                    <a
                        href="https://www.whatsapp.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "none" }}
                    >
                        <Button
                            variant="secondary"
                            className="mt-3 animate__animated animate__swing animate__infinite animate__slow"
                        >
                            Chat Now
                        </Button>
                    </a>
                </Container>
            </section>

            {/* hover Styles */}
            <style>{`
  /* === card ===== */
 .contact-card {
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  border: none;
  border-radius: 15px;
  overflow: hidden;
  background: white;
  cursor: pointer;
  perspective: 1000px; 
}

/* ==== card hover dynamic ==== */
.contact-card:hover {
  transform: scale(1.08) rotateX(5deg) rotateY(5deg);
  background: var(--card-gradient);
  color: white;
  box-shadow: 0 25px 60px var(--card-shadow);
}

/* icon animation */
.contact-card:hover div {
  transform: scale(1.3);
}

.contact-card div {
  transition: transform 0.4s ease;
}
  /* == icon hover ==== */
.social-icons a {
  color: white;
  transition: transform 0.3s ease, color 0.3s ease;
  cursor: pointer;
}

/* === icon hover dynamic === */
.social-icons a:hover {
  transform: translateY(-5px) scale(1.2);
  color: var(--primary-color);
  text-shadow: 0 0 10px var(--primary-color);
}
`}</style>
        </div>
    );
}

export default Contact;