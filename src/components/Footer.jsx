import React, { useState, useContext } from "react";
import { Container, Row, Col, Button, Dropdown, Image } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faYoutube,
  faLinkedinIn,
  faApple,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import { LanguageContext } from "../hooks/LanguageContext";
import logo from "../assets/logo.webp";
import flagEn from "../assets/flag/flag3.png";
import flagEs from "../assets/flag/spain.webp";
import flagFr from "../assets/flag/flag7.png";
import flagDe from "../assets/flag/flag.png";

const Footer = () => {

  const socials = [
    { icon: faFacebookF, color: "#5474b9", link: "https://www.facebook.com/profile.php?id=61582820594664" },
    { icon: faInstagram, color: "#e4405f", link: "https://www.instagram.com/mahi_queen_3686/" },
    { icon: faTwitter, color: "#1da1f2", link: "https://twitter.com" },
    { icon: faYoutube, color: "#ff0000", link: "https://www.youtube.com/@MaheenSohail-o3o" },
    { icon: faLinkedinIn, color: "#0077b5", link: "https://www.linkedin.com/in/maheen-sohail-327b49360/" },
  ];

  const { selectedLang, setSelectedLang } = useContext(LanguageContext);
  const [hovered, setHovered] = useState(null);

  const langOptions = [
    { name: "English", flag: flagEn },
    { name: "Spanish", flag: flagEs },
    { name: "French", flag: flagFr },
    { name: "German", flag: flagDe },
  ];

  return (
    <footer className="bg-light text-dark pt-5">
      <Container>
        <Row className="mb-4">
          {/* Logo */}
          <Col md={3} className="text-center text-md-start mb-4 mb-md-0">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-2">
              <Image src={logo} alt="Brand Logo" width={40} className="me-2" />
              <h3 className="fw-bold mb-0" style={{ color: `var(--text-shadow-color)` }}>Shopping</h3>
            </div>
            <p className="text-muted small">
              Best information about the company goes here but now lorem ipsum is used.
            </p>
            <div className="d-flex gap-2 justify-content-center justify-content-md-start">
              {socials.map((s, idx) => (
                <a
                  key={idx}
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="secondary"
                    className="rounded-circle d-flex align-items-center justify-content-center animate-btn"
                    style={{
                      width: "2rem",
                      height: "2rem",
                      border: "none",
                      backgroundColor: hovered === idx ? s.color : "#6c757d",
                      transition: "all 0.3s",
                    }}
                    onMouseEnter={() => setHovered(idx)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    <FontAwesomeIcon
                      icon={s.icon}
                      style={{
                        color: "white",
                        transform: hovered === idx ? "scale(1.2)" : "scale(1)",
                        transition: "all 0.3s",
                      }}
                    />
                  </Button>
                </a>
              ))}
            </div>
          </Col>

          {/* Other columns */}
          <Col md={9}>
            <Row>
              {[
                {
                  title: "About",
                  links: ["About Us", "Find store", "Categories", "Blogs"],
                },
                {
                  title: "Partnership",
                  links: ["About Us", "Find store", "Categories", "Blogs"],
                },
                {
                  title: "Information",
                  links: ["Help Center", "Money Refund", "Shipping", "Contact Us"],
                },
                {
                  title: "For Users",
                  links: ["Login", "Register", "Settings", "My Orders"],
                },
              ].map((col, idx) => (
                <Col xs={6} md={2} key={idx} className="mb-3 mb-md-0">
                  <h5 className="fw-bold" style={{ color: `var(--text-shadow-color)` }}>{col.title}</h5>
                  <ul className="list-unstyled small text-muted">
                    {col.links.map((link, id) => (
                      <li key={id} className="mb-1">
                        <a href="#" className="text-decoration-none link-hover-theme">
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </Col>
              ))}

              {/* App Buttons */}
              <Col xs={12} md={4} className="mt-3 mt-md-0">
                <h5 className="fw-bold" style={{ color: `var(--text-shadow-color)` }}>Get the App</h5>
                <div className="d-flex flex-column gap-2">
                  <a
                    href="https://www.apple.com/app-store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <Button
                      variant="dark"
                      className="d-flex align-items-center gap-2 py-1 px-3"
                      style={{ width: "150px" }}
                    >
                      <FontAwesomeIcon icon={faApple} />
                      App Store
                    </Button>
                  </a>

                  <a
                    href="https://play.google.com/store/games?hl=en_US"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <Button
                      variant="dark"
                      className="d-flex align-items-center gap-2 py-1 px-3"
                      style={{ width: "150px" }}
                    >
                      <FontAwesomeIcon icon={faGooglePlay} />
                      Google Play
                    </Button>
                  </a>
                </div>
              </Col>
            </Row>

            {/* Link hover CSS */}
            <style type="text/css">
              {`
             .link-hover-theme {
  color: var(--text-muted, #6c757d);
  text-decoration: none;
  transition: all 0.3s ease;
}

.link-hover-theme:hover {
  color: var(--link-hover-color);
  text-decoration: underline !important;
  text-underline-offset: 6px;
}
              `}
            </style>
          </Col>
        </Row>

        {/* Bottom bar */}
        <Row className="pt-3 pb-1 border-top">
          <Col xs={6}>
            <small className="text-muted">© 2026 Shopping. Made by Maheen Sohail.</small>
          </Col>
          <Col xs={6} className="text-end">
            <FooterLanguageDropdown
              selectedLang={selectedLang}
              setSelectedLang={setSelectedLang}
              langOptions={langOptions}
            />
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

// Language dropdown
function FooterLanguageDropdown({ selectedLang, setSelectedLang, langOptions }) {
  return (
    <Dropdown align="end">
      <Dropdown.Toggle variant="light" size="sm">
        <Image src={selectedLang.flag} width={20} height={20} className="me-2" />
        {selectedLang.name}
      </Dropdown.Toggle>
      <Dropdown.Menu>
        {langOptions.map((opt, idx) => (
          <Dropdown.Item
            key={idx}
            onClick={() => {
              setSelectedLang(opt);
              localStorage.setItem("lang", JSON.stringify(opt));
            }}
            className="d-flex align-items-center gap-2"
          >
            <Image src={opt.flag} width={20} height={20} />
            {opt.name}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}