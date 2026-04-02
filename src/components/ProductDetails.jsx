import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import useScrollAnimation from "../hooks/useScrollAnimation";
import { ShieldCheckIcon, ChatBubbleLeftRightIcon, TruckIcon } from "@heroicons/react/24/outline";
import { Button, Toast, ToastContainer } from "react-bootstrap";


import wallet from "../assets/item4.png";
import Watch from "../assets/item8.jpg";
import Headphones from "../assets/item7.png";
import shorts from "../assets/item6.png";
import appliance from "../assets/appliance.jpg";

function ProductDetails() {
  const [show, setShow] = useState(false);
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  // Refs for sections
  const productRef = useRef(null);
  const relatedRef = useRef(null);
  const discountRef = useRef(null);
  const iconsRef = useRef(null);

  // Fetch product
  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err));
  }, [id]);

  // Scroll Animations
  useScrollAnimation(productRef, { x: -100 }, [product]);
  useScrollAnimation(relatedRef, { scale: 0.8, y: 50, opacity: 0 }, [product]);
  useScrollAnimation(discountRef, { scale: 0.7, y: 50, opacity: 0 }, [product]);
  useScrollAnimation(iconsRef, { x: 100, opacity: 0 }, [product]);

  // Related Products
  const relatedProducts = [
    { name: "Leather wallet", img: wallet, price: "$10.00 - $20.00" },
    { name: "Stylish Watch", img: Watch, price: "$50.00 - $60.00" },
    { name: "Modern Headphones", img: Headphones, price: "$70.00 - $80.00" },
    { name: "Jeans shorts", img: shorts, price: "$20.00 - $30.00" },
    { name: "Xiaomi Redmi 8 Original", img: appliance, price: "$36.00 - $40.00" },
  ];

  if (!product) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="container py-5 mt-5">

      {/* Product Section */}
      <div ref={productRef} className="row align-items-center my-5">
        <div className="col-md-6 text-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{ maxHeight: "400px", objectFit: "contain" }}
            className="img-fluid"
          />
        </div>
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h4 className="text-danger">${product.price}</h4>
          <Button
            className="btn border-0 mt-3 animate-btn"
            onClick={() => setShow(true)}
            style={{ backgroundColor: `var(--btn-color)` }}
          >
            Add to Cart
          </Button>

          <ToastContainer position="top-end" className="p-3">
            <Toast
              bg="success"
              show={show}
              onClose={() => setShow(false)}
              delay={3000}
              autohide
            >
              <Toast.Body className="text-white">
                ✅ Product added successfully!
              </Toast.Body>
            </Toast>
          </ToastContainer>
        </div>
      </div>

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

      {/* Super Discount */}
      <div ref={discountRef} className="my-5 rounded bg-white text-black shadow p-4 p-md-5">
        <div className="row align-items-center text-center text-md-start">
          <div className="col-md-8 mb-3 mb-md-0">
            <h2 className="display-6 fw-bold" style={{ textShadow: "2px 2px 3px black" }}>
              Super discount on more than 100 USD
            </h2>
            <p className="text-dark fs-5 mt-2 mb-0">
              Have you ever finally just write dummy info
            </p>
          </div>
          <div className="col-md-4 text-md-end">
            <button className="btn text-white fw-semibold px-4 py-2
             animate__animated animate__swing  animate__infinite animate__slow"
              style={{ backgroundColor: `var(--btn-color)` }}>Shop Now</button>
          </div>
        </div>
      </div>

      {/* Icons Section */}
      <div ref={iconsRef} className="container mt-5 py-4">
        <div className="row text-center text-md-start justify-content-center">
          {[{ icon: <ShieldCheckIcon className="icon-svg" />, title: "Secure payment" },
          { icon: <ChatBubbleLeftRightIcon className="icon-svg" />, title: "Customer support" },
          { icon: <TruckIcon className="icon-svg" />, title: "Free delivery" }].map((item, idx) => (
            <div key={idx} className="col-12 col-sm-6 col-md-4 mb-4">
              <div className="icon-box d-flex align-items-center justify-content-center justify-content-md-start gap-3 p-3 rounded shadow-sm bg-white text-black">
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
  );
}

export default ProductDetails;
