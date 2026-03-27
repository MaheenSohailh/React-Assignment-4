import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ReactTyped } from "react-typed";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import useScrollAnimation from "../hooks/useScrollAnimation";
import gsap from "gsap";


import Video from "../assets/Video.mp4";

// /// slider ///
import slide1 from "../assets/slider1.jpg";
import slide2 from "../assets/slider2.jpg";
import slide3 from "../assets/slider3.jpg";

import images from "../assets/images.png";
import music from "../assets/music.png";
import calculator from "../assets/calculator.png";

// /// swiper img ///
import img1 from "../assets/phone.png";
import img2 from "../assets/Cameras.png";
import img3 from "../assets/Gaming.png";
import img4 from "../assets/lamp.png";
import img5 from "../assets/plant.png";
import img6 from "../assets/Laptops.png";


const Hero = () => {
  const sectionRef = useRef(null);
  const CardsRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useScrollAnimation(sectionRef);
  useScrollAnimation(CardsRef, {
    scale: 0.8,
    opacity: 0,
    duration: 1
  });
  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;

    gsap.set(leftRef.current, { x: -200, opacity: 0 });
    gsap.set(rightRef.current, { x: 200, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: rightRef.current,
        start: "top 80%",
      },
    });

    tl.to(rightRef.current, {
      x: 0,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    }).to(
      leftRef.current,
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
      },
      "-=0.5"
    );
  }, []);

  const cards = [
    {
      img: images,
      title: "Image Gallery",
      text: "Image Gallery is a responsive section that displays images in an organized and visually appealing layout for easy viewing and exploration.",
      link: "https://magenta-cupcake-961ccf.netlify.app/",
    },
    {
      img: music,
      title: "Music",
      text: "Music is an audio entertainment feature that allows users to listen to songs and enjoy a smooth and engaging sound experience.",
      link: "https://verdant-paletas-5845c7.netlify.app/",
    },
    {
      img: calculator,
      title: "Calculator",
      text: "Calculator is a useful tool that helps users perform quick and accurate mathematical calculations with ease.",
      link: "https://cool-gingersnap-cec928.netlify.app/",
    },
  ];

  const swiper = [
    {
      imgs: img1,
      title: "Phone",
      text: "A modern smartphone with sleek design and advanced features for communication.",
    },
    {
      imgs: img2,
      title: "Cameras",
      text: "High-quality cameras for capturing photos and videos with precision and clarity.",
    },
    {
      imgs: img3,
      title: "Gaming",
      text: "Gaming consoles and accessories designed for immersive and high-performance play.",
    },
    {
      imgs: img4,
      title: "Lamp",
      text: "Stylish and functional lamps to brighten up your home or workspace.",
    },
    {
      imgs: img5,
      title: "Plant",
      text: "Indoor plants that add freshness and natural beauty to any room.",
    },
    {
      imgs: img6,
      title: "Laptops",
      text: "Powerful laptops suitable for work, study, and multimedia use.",
    },

  ];
  return (
    <>
      {/* //// slider ///// */}
      <div id="carouselExampleCaptions"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="4000"
        data-bs-pause="false">

        <div className="carousel-inner" style={{ maxHeight: "600px" }}>

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src={slide1}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 1"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={[" Elevate Your Everyday Style"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5">
                Discover premium shopping bags crafted with elegance and durability for your daily essentials.
              </p>
              <div>
                <Link to="/" className="btn btn-danger px-4 py-2 mt-2 animate-btn fade-in-btn">Shop Collection</Link>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src={slide2}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 2"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={["Trendy Bags for Every Occasion"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5">
                From casual outings to special events, find the perfect bag that matches your personality.
              </p>
              <div>
                <Link to="/" className="btn custom-orange text-white px-4 py-2 mt-2 animate__animated animate__tada animate__infinite animate__slow">Explore Now</Link>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src={slide3}
              className="d-block w-100"
              style={{ height: "600px", objectFit: "cover" }}
              alt="Slide 3"
            />

            <div className="carousel-caption d-flex flex-column justify-content-center h-100 text-center text-md-start">
              <h1 className="fw-bold display-6 display-md-4">
                <ReactTyped
                  strings={["Exclusive Deals on Stylish Bags"]}
                  typeSpeed={80}
                  backSpeed={50}
                  backDelay={1500}
                  loop
                />
              </h1>
              <p className="lead fs-6 fs-md-5">
                Upgrade your wardrobe with our latest designs at unbeatable prices. Limited time offer!
              </p>
              <div>
                <Link to="/" className="btn btn-primary px-4 py-2 mt-2 animate-btn animate__animated animate__jello animate__infinite animate__slow"> Grab the Deal</Link>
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

      {/* ///// video */}
      <Container fluid className="py-5">
        <Container>
          <Row className="align-items-center">

            {/* LEFT SIDE */}
            <Col ref={leftRef} md={6} className="mb-4 mb-md-0 text-center text-md-start my-5">
              <h1 className="fw-bold display-5 mb-3">
                Discover Our{" "}
                <span style={{ color: `var(--text-shadow-color)` }}>
                  <ReactTyped
                    strings={[
                      "Premium",
                      "Stylish",
                      "Trendy",
                      "Exclusive",
                    ]}
                    typeSpeed={70}
                    backSpeed={40}
                    loop
                  />
                </span>
              </h1>

              <p className="lead mb-4">
                Elevate your everyday fashion with our elegant and durable bags
                crafted specially for modern lifestyle.
              </p>

              {/* / circle  */}
              <div className="d-flex justify-content-center justify-content-md-start mt-4">
                <div className="circle-wrapper position-relative">
                  <svg
                    className="rotating-text"
                    width="150"
                    height="150"
                    viewBox="0 0 150 150"
                  >
                    <defs>
                      <path
                        id="circlePath"
                        d="M75,75 m-60,0 a60,60 0 1,1 120,0 a60,60 0 1,1 -120,0"
                      />
                    </defs>

                    <text fill="var(--text-shadow-color)" fontSize="14" fontWeight="600">
                      <textPath href="#circlePath">
                        • SHOP NOW • NEW COLLECTION • PREMIUM BAGS •
                      </textPath>
                    </text>
                  </svg>

                  {/* Center Dot */}
                  <div className="center-dot" style={{ backgroundColor: "var(--text-shadow-color)" }}></div>
                </div>
              </div>


            </Col>

            {/* RIGHT SIDE VIDEO */}
            <Col ref={rightRef} md={6} className="text-center">
              <video
                src={Video}
                autoPlay
                loop
                muted
                playsInline
                className="w-100 rounded shadow"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </Col>

          </Row>
        </Container>
      </Container>

      {/* ===== cards section ===== */}
      <section ref={sectionRef} className="py-5">
        <Container>
          <h1 className="my-2 my-md-5 text-center fw-bold display-5"
            style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}>My Project</h1>
          <Row className="g-4">
            {cards.map((card, index) => (
              <Col key={index} md={4} sm={6} xs={12}>
                <Card className="h-100 border-0 hero-card shadow-lg">
                  <Card.Body className="text-center">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="img-fluid mb-3"
                      style={{ maxHeight: "200px" }}
                    />
                    <Card.Title className="fw-bold fs-4 mb-3" style={{ textShadow: "2px 2px 5px rgba(0, 0, 0, 0.49)" }}>
                      {card.title}
                    </Card.Title>
                    <Card.Text className="text-muted mb-4">
                      {card.text}
                    </Card.Text>

                    <Button
                      className="hero-btn px-4 animate-btn"
                      href={card.link}
                      target="_blank"
                      style={{ backgroundColor: `var(--btn-color)` }}
                    >
                      Live Demo
                    </Button>

                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===== swiper section ===== */}
      <section ref={CardsRef} className="py-5">
        <Container>
          <h1
            className="text-center fw-bold display-5"
            style={{ textShadow: `3px 4px 6px var(--text-shadow-color)` }}
          >
            Products
          </h1>

          <Swiper
            modules={[Autoplay, Pagination]}
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            autoplay={{ delay: 2500 }}
            pagination={{ clickable: true }}
            breakpoints={{
              576: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
            }}
          >
            {swiper.map((item, idx) => (
              <SwiperSlide key={idx} className="py-5">
                <div className="p-4 bg-white shadow rounded text-center slider-card hero-card">
                  <img
                    src={item.imgs}
                    alt={item.title}
                    className="img-fluid mb-2"
                    style={{ maxHeight: "140px" }}
                  />
                  <h5 className="fw-bold text-black" style={{ textShadow: "2px 2px 3px rgba(49, 48, 48, 0.64)" }}>{item.title}</h5>
                  <p className="text-muted">{item.text}</p>
                  <Link
                    to="/products"
                    className="btn text-white mt-2 animate__animated animate__bounce hero-btn animate-btn"
                    style={{ backgroundColor: `var(--btn-color)` }}
                  >
                    Learn More
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
      </section>

      {/* CSS */}
      <style>{`
        .hero-card {
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .hero-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }

        .hero-btn {
          border: none;
          transition: all 0.3s ease;
        }

        .hero-card:hover .hero-btn {
          background-color: #000 !important;
          transform: scale(1.1);
        }

        .slider-card {
          transition: transform 0.3s ease;
        }

        .slider-card:hover {
          transform: scale(1.05);
        }

        .swiper-pagination-bullet {
         background-color: var(--text-shadow-color);
          opacity: 0.5 !important;
          width: 20px !important;   
           height: 6px !important;  
           border-radius: 20% !important; 
           margin: 0 3px !important;  
            }

           .swiper-pagination-bullet-active {
             background: black !important;
             opacity: 1 !important;
           }

      `}</style>
    </>
  );
};

export default Hero;