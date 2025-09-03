import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Images list
  const images = [
    "https://fortune.com/img-assets/wp-content/uploads/2023/05/F500-2023-Verizon-GettyImages-1247553311.jpg",
    "https://s.financesonline.com/uploads/2023/10/image1-31.png",
    "https://media.licdn.com/dms/image/v2/D4E22AQEJBvPugPKxfA/feedshare-shrink_800/B4EZRv0v_jGcAo-/0/1737042887707?e=2147483647&v=beta&t=XVGZm6Gj5p4xP-BgFqKR6K9KtqpPOyF5luQcFyVD_zU",
  ];

  // Auto-slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // every 3 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page" style={{ fontFamily: "Arial, sans-serif" }}>
      {/* Navbar */}
      <nav
        className="navbar"
        style={{
          backgroundColor: "white",
          padding: "15px 30px",
          borderBottom: "1px solid #eee",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          className="nav-container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <h2 style={{ color: "red", fontWeight: "bold", margin: 0 }}>
            verizon <span style={{ color: "black" }}>business</span>
          </h2>

          {/* Links */}
          <div style={{ display: "flex", gap: "20px" }}>
            <Link to="/" style={navLinkStyle}>
              Home
            </Link>
            <Link to="/about" style={navLinkStyle}>
              About Us
            </Link>
            <Link to="/contact" style={navLinkStyle}>
              Contact
            </Link>
            <Link to="/login" style={navLinkStyle}>
              Login
            </Link>
            <Link to="/signup" style={navLinkStyle}>
              Signup
            </Link>
          </div>

          {/* CTA */}
          <div>
            <button
              style={{
                background: "black",
                color: "white",
                padding: "8px 15px",
                borderRadius: "20px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Contact Sales
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        className="hero"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          backgroundColor: "black",
          color: "white",
          height: "85vh",
          paddingLeft: "50px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Left: Text */}
        <div style={{ zIndex: 2 }}>
          <h1 style={{ fontSize: "3rem", fontWeight: "bold", lineHeight: 1.2 }}>
            Make your vision <br /> a reality
          </h1>
          <button
            onClick={() => setVideoOpen(true)}
            style={{
              marginTop: "20px",
              backgroundColor: "white",
              color: "black",
              padding: "12px 25px",
              borderRadius: "25px",
              border: "2px solid black",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ▶ Play video
          </button>
        </div>

        {/* Right: Image Slideshow */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            height: "100%",
            width: "70%",
            overflow: "hidden",
          }}
        >
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`slide-${index}`}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: index === currentIndex ? 1 : 0,
                transition: "opacity 1s ease-in-out",
              }}
            />
          ))}
        </div>
      </header>

      {/* Video Modal */}
      {videoOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 200,
          }}
        >
          <div
            style={{
              background: "black",
              padding: "10px",
              borderRadius: "10px",
              textAlign: "center",
              width: "80%",
              maxWidth: "900px",
            }}
          >
            <iframe
              width="100%"
              height="500"
              src="https://www.youtube.com/embed/yW5F6RtfKRg?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setVideoOpen(false)}
              style={{
                marginTop: "15px",
                background: "white",
                color: "black",
                padding: "8px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✖ Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const navLinkStyle = {
  color: "black",
  textDecoration: "none",
  fontWeight: "500",
};

export default Home;