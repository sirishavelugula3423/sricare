import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import hosp from "./assets/hosp.jpg"; // Background image

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      
      {/* Navigation bar */}
      <nav className="navbar">
        <h1 className="logo">🏥 SriCare Hospital</h1>

        <div className="nav-buttons1">
          <h4 onClick={() => navigate("/about")}>About us</h4>
          <h4 onClick={() => navigate("/locations")}>Locations</h4>
          <h4 onClick={() => navigate("/specialities")}>Specialities</h4>
          <h4 onClick={() => navigate("/careers")}>Careers</h4>
          <h4 onClick={() => navigate("/contact")}>Contact</h4>
<h4 onClick={() => navigate("/login")}>Login</h4>
          

        </div>
      </nav>

      {/* Full-screen hero section */}
      <header className="hero-section">
        <img src={hosp} alt="Hospital" className="hero-bg" />

        <div className="hero-overlay">
          <h2>Welcome to SriCare Hospital</h2>
          <p>
            Your health is our priority — we provide world-class healthcare
            with advanced facilities.
          </p>

          {/* NEW WHITE SMALL BUTTON */}
          <button
            className="learn-btn"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>
        </div>
      </header>

      {/* Services Section */}
      <section className="services">
        <h2>Our Services</h2>

        <div className="service-cards">
          <div className="card">
            <h3>👨‍⚕️ Outpatient Care</h3>
            <p>Consult with expert doctors for all your medical needs.</p>
          </div>

          <div className="card">
            <h3>💊 Pharmacy</h3>
            <p>Get genuine medicines at our in-house pharmacy.</p>
          </div>

          <div className="card">
            <h3>🧪 Labs</h3>
            <p>Advanced diagnostic lab services with accurate results.</p>
          </div>

          <div className="card">
            <h3>🩸 Blood Bank</h3>
            <p>Safe and reliable blood bank services available 24/7.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 SriCare Hospital. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
