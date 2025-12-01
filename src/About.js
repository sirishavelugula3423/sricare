import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Header */}
      <header className="about-header">
        <h1>About SriCare Hospital</h1>
        <p>A Legacy of Hope & Care</p>
      </header>

      {/* Overview Section */}
      <section className="about-section">
        <h2>Overview</h2>
        <p>
          For over two decades, <strong>SriCare Hospital</strong> has been providing
          trusted, affordable, and advanced healthcare to people from all walks
          of life. Guided by compassion, ethics, and medical excellence, our
          hospital has evolved into a multi-specialty center known for
          excellence and patient-first care.
        </p>
        <p>
          With world-class facilities, highly skilled doctors, and
          patient-friendly services, we continue to set new standards in
          healthcare across multiple specialities and subspecialties.
        </p>

        <div className="stats-grid">
          <div className="stat">
            <h3>4</h3>
            <p>Independent Hospitals</p>
          </div>
          <div className="stat">
            <h3>2,500+</h3>
            <p>Beds</p>
          </div>
          <div className="stat">
            <h3>60+</h3>
            <p>Medical Specialties</p>
          </div>
          <div className="stat">
            <h3>600+</h3>
            <p>Specialist Doctors</p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          To provide world-class healthcare services at affordable costs with
          empathy, excellence, and respect for the individual.
        </p>

        <h2>Our Vision</h2>
        <p>
          To become the most trusted healthcare institution in the region,
          delivering clinical excellence through innovation and compassion.
        </p>
      </section>

      {/* Core Values */}
      <section className="about-section">
        <h2>Core Values</h2>
        <ul className="core-values">
          <li><strong>Care:</strong> We stay true to the trust placed in us, always prioritizing patient well-being.</li>
          <li><strong>Courtesy:</strong> We create a welcoming, stress-free experience for patients and families.</li>
          <li><strong>Capability:</strong> We embrace advanced technology and continuous learning.</li>
          <li><strong>Character:</strong> We provide personalized, compassionate care to everyone we serve.</li>
          <li><strong>Commitment:</strong> We pursue excellence through research, innovation, and education.</li>
          <li><strong>Contribution:</strong> We give back through health camps, education, and community initiatives.</li>
        </ul>
      </section>

      {/* Key Features */}
      <section className="about-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>🏥 Quality Care</h3>
            <p>
              Our commitment to excellence and constant improvement ensures
              top-quality treatment for all patients.
            </p>
          </div>
          <div className="feature">
            <h3>⚙️ Advanced Technology</h3>
            <p>
              Cutting-edge diagnostic and surgical technology for safe and
              accurate care.
            </p>
          </div>
          <div className="feature">
            <h3>🩺 Skilled Team</h3>
            <p>
              Our doctors and staff are experienced professionals available
              round-the-clock for all emergencies.
            </p>
          </div>
          <div className="feature">
            <h3>💖 Compassionate Service</h3>
            <p>
              We treat every patient with empathy, dignity, and personal
              attention throughout their healing journey.
            </p>
          </div>
        </div>
      </section>

      {/* Community Service */}
      <section className="about-section">
        <h2>Community Service</h2>
        <p>
          As part of our commitment to social responsibility, SriCare Hospital
          conducts health awareness programs, mobile hospital services, and free
          health camps in rural and underserved regions.
        </p>
      </section>

      {/* Contact Info */}
      <footer className="about-footer">
        <h2>Contact Us</h2>
        <p>📍 Address: 123 Health Avenue, Hyderabad, India</p>
        <p>📞 Phone: +91 98765 43210</p>
        <p>✉️ Email: info@sricarehospital.com</p>
        <p>© 2025 SriCare Hospital. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default About;
