import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Dropdown } from "react-bootstrap";
import { gsap } from "gsap";
import logo from "../assets/logo.webp";
import { ThemeContext } from "../hooks/ThemeContext";


function Header() {
  const location = useLocation();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const linksRef = useRef([]);
  const dropdownItemsRef = useRef([]);

  // // Animate header background on theme change
  useEffect(() => {
    const bgColors = {
      red: "rgba(0,0,0,0.7)",
      blue: "rgba(0,123,255,0.8)",
      orange: "rgba(255,127,0,0.8)",
    };
    if (headerRef.current) {
      gsap.to(headerRef.current, { backgroundColor: bgColors[theme], duration: 0.5 });
    }

    // Body background & text
    if (theme === "red") {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#fff";
    } else if (theme === "blue") {
      document.body.style.backgroundColor = "#e0f0ff";
      document.body.style.color = "#000";
    } else {
      document.body.style.backgroundColor = "#fff3e0";
      document.body.style.color = "#000";
    }
  }, [theme]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Scroll hide/show
  useEffect(() => {
    let lastScroll = 0;
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      if (!headerRef.current) return;
      if (currentScroll > lastScroll) {
        gsap.to(headerRef.current, { y: -100, duration: 0.3, ease: "power2.out" });
      } else {
        gsap.to(headerRef.current, { y: 0, duration: 0.3, ease: "power2.out" });
      }
      lastScroll = currentScroll <= 0 ? 0 : currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Links hover animation
  const handleMouseEnterLink = (el) => {
    const hoverColor = theme === "red" ? "#fff" : theme === "blue" ? "white" : "white";
    gsap.to(el, { scale: 1.1, color: hoverColor, duration: 0.3 });
  };
  const handleMouseLeaveLink = (el, isActive) => {
    const normalColor = isActive ? "white" : (theme === "red" ? "red" : "#000");
    gsap.to(el, { scale: 1, color: normalColor, duration: 0.3 });
  };

  // Dropdown hover animation
  const handleMouseEnterDropdown = (el) => {
    const hoverColor = theme === "red" ? "red" : theme === "blue" ? "#007bff" : "orange";
    gsap.to(el, { scale: 1.05, color: hoverColor, duration: 0.2 });
  };
  const handleMouseLeaveDropdown = (el) => {
    gsap.to(el, { scale: 1, color: "#000", duration: 0.2 });
  };

  // ///  links ////
  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Contact Us", path: "/contact" },
    { name: "Services", path: "/services" },
  ];

  const linkStyle = {
    color: theme === "red" ? "red" : "#000",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    borderColor: theme === "red" ? "red" : "transparent",
    color: theme === "red" ? "red" : "#000",
    boxShadow:
      "rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px",
    backgroundColor:
      theme === "red" ? "transparent" : theme === "blue" ? "rgba(0,123,255,0.9)" : "rgba(255,127,0,0.9)",
    transition: "all 0.3s ease",
  };

  return (
    <Navbar
      ref={headerRef}
      expand="lg"
      fixed="top"
      style={{ transition: "all 0.3s ease", backdropFilter: "blur(10px)" }}
      className="p-3"
      expanded={menuOpen}
    >
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center fw-bold fs-2" style={linkStyle}>
          <img src={logo} alt="logo" width="40" className="me-2" />
          Shopping
        </Navbar.Brand>

        {/* Hamburger toggle */}
        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ borderColor: theme === "red" ? "red" : "#000" }}
        >
          <span
            style={{
              display: "inline-block",
              width: "1.5em",
              height: "1.5em",
              backgroundImage: menuOpen
                ? `url('data:image/svg+xml;charset=utf8,<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg"><line x1="5" y1="5" x2="25" y2="25" stroke="${theme === "red" ? "red" : "#000"}" stroke-width="2"/><line x1="25" y1="5" x2="5" y2="25" stroke="${theme === "red" ? "red" : "#000"}" stroke-width="2"/></svg>')`
                : `url('data:image/svg+xml;charset=utf8,<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg"><line x1="4" y1="7" x2="26" y2="7" stroke="${theme === "red" ? "red" : "#000"}" stroke-width="2"/><line x1="4" y1="15" x2="26" y2="15" stroke="${theme === "red" ? "red" : "#000"}" stroke-width="2"/><line x1="4" y1="23" x2="26" y2="23" stroke="${theme === "red" ? "red" : "#000"}" stroke-width="2"/></svg>')`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          />
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto gap-3 fs-5">
            {links.map((item, idx) => {
              const isActive = location.pathname === item.path;

              return (
                <Nav.Link
                  key={idx}
                  as={Link}
                  to={item.path}
                  style={{
                    ...linkStyle,
                    color: isActive ? "white" : linkStyle.color,
                    fontWeight: isActive ? "bold" : "normal",
                  }}
                  ref={(el) => (linksRef.current[idx] = el)}
                  onMouseEnter={() => handleMouseEnterLink(linksRef.current[idx])}
                  onMouseLeave={() =>
                    handleMouseLeaveLink(linksRef.current[idx], isActive)
                  }
                >
                  {item.name}
                </Nav.Link>
              );
            })}
          </Nav>

          {/* Theme Dropdown */}
          <Dropdown className="ms-auto">
            <Dropdown.Toggle style={buttonStyle} id="dropdown-theme-toggle" className="animate__animated animate__pulse animate__infinite animate__slow">
              {theme === "red" ? "Default Theme" : theme === "blue" ? "Blue Theme" : "Orange Theme"}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {["red", "blue", "orange"].map((t, idx) => (
                <Dropdown.Item
                  key={idx}
                  ref={(el) => (dropdownItemsRef.current[idx] = el)}
                  onClick={() => toggleTheme(t)}
                  onMouseEnter={() => handleMouseEnterDropdown(dropdownItemsRef.current[idx])}
                  onMouseLeave={() => handleMouseLeaveDropdown(dropdownItemsRef.current[idx])}
                >
                  {t === "red" ? "Default" : t === "blue" ? "Blue" : "Orange"}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;