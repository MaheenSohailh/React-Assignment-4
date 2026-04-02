import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Row, Col } from "react-bootstrap";
import { gsap } from "gsap";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { ShieldCheckIcon, ChatBubbleLeftRightIcon, TruckIcon } from "@heroicons/react/24/outline";
// ////// slider ///
import { ReactTyped } from "react-typed";
import product1 from "../assets/product1.webp";
import product2 from "../assets/product2.webp";
import product3 from "../assets/product3.webp";

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const cardsRef = useRef([]);
  const iconsRef = useRef(null);


  // Fetch products
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err));
  }, []);

  // Scroll animation on cards
  useScrollAnimation(cardsRef, {}, [products]);
  useScrollAnimation(iconsRef, { x: 100, opacity: 0 }, [products]);

  // Filtered products based on search
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // Hover animation for card & button
  const handleCardHover = (el, buttonEl) => {
    if (!el || !buttonEl) return;
    gsap.to(el, { scale: 1.05, boxShadow: "0px 15px 25px rgba(0,0,0,0.2)", duration: 0.3 });
    gsap.to(buttonEl, { y: -5, duration: 0.3 });
  };

  const handleCardLeave = (el, buttonEl) => {
    if (!el || !buttonEl) return;
    gsap.to(el, { scale: 1, boxShadow: "0px 2px 8px rgba(0,0,0,0.1)", duration: 0.3 });
    gsap.to(buttonEl, { y: 0, duration: 0.3 });
  };


  const headingRef = useRef(null);
  console.log(products);

  useScrollAnimation(
    headingRef,
    {
      scale: 0.6,
      y: 0,
      opacity: 0,
      duration: 1,
    },
    []
  );


  return (
    <>
      {/* // // slider /// */}
      <div id="carouselExampleCaptions"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="4000"
        data-bs-pause="false">

        <div className="carousel-inner" style={{ maxHeight: "600px" }}>

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src={product1}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 1"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start text-black">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={[" Elevate Your Everyday Style"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5 fw-bold">
                Discover premium shopping bags crafted with elegance and durability for your daily essentials.
              </p>
              <div>
                <Link to="/Products" className="btn btn-danger px-4 py-2 mt-2 animate-btn fade-in-btn">Shop Collection</Link>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src={product2}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 2"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start text-black">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={["Trendy Bags for Every Occasion"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5 fw-bold">
                From casual outings to special events, find the perfect bag that matches your personality.
              </p>
              <div>
                <Link to="/Products" className="btn custom-orange text-white px-4 py-2 mt-2 animate__animated animate__tada animate__infinite animate__slow">Explore Now</Link>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src={product3}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 3"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start text-black">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={["Exclusive Deals on Stylish Bags"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5 fw-bold">
                Upgrade your wardrobe with our latest designs at unbeatable prices. Limited time offer!
              </p>
              <div>
                <Link to="/Products" className="btn btn-primary px-4 py-2 mt-2 animate-btn animate__animated
                 animate__jello animate__infinite animate__slow"> Grab the Deal</Link>
              </div>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

      <div className="container py-5 mt-5">
        {/* Search Input */}
        <div ref={headingRef} className="d-flex flex-column flex-md-row 
        justify-content-between align-items-md-center mb-4 gap-3">

          {/* Left Side Title */}
          <h2 className="text-center fw-bold display-5"
            style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}>Products</h2>

          {/* Right Side Search */}
          <div className="d-flex align-items-center gap-2">

            <input
              type="text"
              className="form-control search-input"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "180px",
                border: "2px solid var(--primary-color)",
                borderRadius: "20px",
                transition: "0.3s",
              }}
              onFocus={(e) =>
              (e.target.style.boxShadow =
                "0 0 8px var(--primary-color)")
              }
              onBlur={(e) => (e.target.style.boxShadow = "none")}
            />

            <button
              className="btn text-white"
              style={{
                borderRadius: "20px",
                transition: "0.3s",
                backgroundColor: `var(--btn-color)`
              }}
              onMouseEnter={(e) =>
                gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3 })
              }
              onMouseLeave={(e) =>
                gsap.to(e.currentTarget, { scale: 1, duration: 0.3 })
              }
            >
              Search
            </button>

          </div>
        </div>

        {/*//// not found /// */}

        {filteredProducts.length > 0 ? (
          <Row>
            {filteredProducts.map((index) => (
              <Col key={index} md={4} className="mb-">
              </Col>
            ))}
          </Row>
        ) : (
          search && (
            <div className="text-center w-100 animate__animated animate__fadeIn">
              <h3 className="fw-bold" style={{ color: `var(--text-shadow-color)` }}>
                😕 No Product Found
              </h3>
              <p>
                We couldn’t find anything matching "{search}" 🔍
              </p>
            </div>
          )
        )}

        <div className="row justify-content-center px-3 px-md-0">
          {filteredProducts.map((item, index) => (
            <div
              key={item.id}
              className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center card mx-5 mx-md-4 my-2"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div
                className="h-100 w-100"
                style={{ cursor: "pointer", maxWidth: "300px" }}
                onMouseEnter={(e) =>
                  handleCardHover(
                    cardsRef.current[index],
                    e.currentTarget.querySelector("a.btn")
                  )
                }
                onMouseLeave={(e) =>
                  handleCardLeave(
                    cardsRef.current[index],
                    e.currentTarget.querySelector("a.btn")
                  )
                }
              >
                <img
                  src={item.thumbnail}
                  className="card-img-top p-3"
                  style={{ height: "200px", objectFit: "contain" }}
                  alt={item.title}
                />

                <div className="card-body d-flex flex-column">
                  <h6> {item.title.length > 40
                    ? item.title.slice(0, 40) + "..."
                    : item.title}</h6>
                  <p className="fw-bold">${item.price}</p>

                  <Link
                    to={`/products/${item.id}`}
                    className="btn text-white mt-auto"
                    style={{ backgroundColor: `var(--btn-color)` }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Icons Section */}
        <div ref={iconsRef} className="container mt-5 py-4">
          <div className="row text-center text-md-start justify-content-center">
            {[{ icon: <ShieldCheckIcon className="icon-svg" />, title: "Secure payment" },
            { icon: <ChatBubbleLeftRightIcon className="icon-svg" />, title: "Customer support" },
            { icon: <TruckIcon className="icon-svg" />, title: "Free delivery" }].map((item, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 mb-4">
                <div className="icon-box d-flex align-items-center justify-content-center
                 justify-content-md-start gap-3 p-3 rounded shadow-sm bg-white text-black">
                  <div className="icon-circle">{item.icon}</div>
                  <div>
                    <h5 className="fw-semibold mb-1">{item.title}</h5>
                    <p className="small mb-0">Have you ever finally just</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Products;
