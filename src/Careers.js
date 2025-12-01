import React, { useState } from "react";
import "./Careers.css";

import Culture from "./assets/Culture.png";
import Motivated from "./assets/Motivated.png";
import Opportunities from "./assets/Opportunities.png";

const Careers = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    resume: "",
    message: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (e.target.type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError("⚠️ Please fill all required fields.");
      setSuccess("");
      return;
    }
    setSuccess("✅ Your application has been submitted!");
    setError("");
    setFormData({
      name: "",
      email: "",
      phone: "",
      resume: "",
      message: "",
    });
  };

  return (
    <>
      <div className="career-page">
        {/* INTRO SECTION */}
        <section className="intro-section">
          <h2>
            Come be a part of a legacy of excellence at{" "}
            <span className="highlight">SriCare</span>{" "}
            <span className="highlight">Hospitals!</span>
          </h2>
          <p>
            For over three decades, SriCare Hospitals has stood as a beacon of
            quality healthcare, fostering a vibrant work environment where
            collaboration, trust, and accountability thrive towards a common
            purpose.
          </p>
        </section>

        {/* INFO CARDS */}
        <div className="info-grid">
          <div className="info-card">
            <img src={Culture} alt="Our Culture" />
            <h3>Our Culture</h3>
            <p>
              Guided by a mission, rooted in values, and steered by astute
              leadership, our work culture sets new standards of excellence in
              healthcare delivery.
            </p>
          </div>

          <div className="info-card">
            <img src={Motivated} alt="Motivated Team" />
            <h3>Motivated Team</h3>
            <p>
              Our highly motivated and confident team is dedicated to delivering
              quality care with integrity, always adhering to the highest ethical
              standards.
            </p>
          </div>

          <div className="info-card">
            <img src={Opportunities} alt="Opportunities" />
            <h3>Opportunities for All</h3>
            <p>
              Whether you’re an experienced professional or a fresh graduate,
              SriCare Hospitals welcomes you to join our ranks and contribute to
              one of India’s foremost healthcare organizations.
            </p>
          </div>
        </div>

        {/* VIDEO + FORM SECTION */}
        <section className="career-container">
          <div className="career-left">
            <h2>
              Join <span className="highlight">SriCare Hospitals</span> and be
              part of our mission to deliver world-class healthcare!
            </h2>

            <div className="video-container">
              <iframe
                src="https://www.youtube.com/embed/IZHg3Xi-dLM"
                title="SriCare Hospitals"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="career-right">
            <div className="apply-box">
              <h3>APPLY NOW</h3>

              {success && <div className="alert success">{success}</div>}
              {error && <div className="alert error">{error}</div>}

              <form onSubmit={handleSubmit}>
                <label>Full Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                />

                <label>Phone*</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 81234 56789"
                />

                <label>Email Address*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />

                <label>Resume*</label>
                <input type="file" name="resume" onChange={handleChange} />

                <label>Message*</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write a short message..."
                ></textarea>

                <button type="submit">Send Application</button>
              </form>

              <p className="note">
                By clicking on Send, you agree to receive communication from
                SriCare Hospitals on email, SMS, and WhatsApp.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* FOOTER SECTION */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h3>About SriCare</h3>
            <ul>
              <li><a href="#!">Overview</a></li>
              <li><a href="#!">Achievements</a></li>
              <li><a href="#!">Awards & Recognitions</a></li>
              <li><a href="#!">SriCare in News</a></li>
              <li><a href="#!">Contact Us</a></li>
              <li><a href="#!">Careers</a></li>
              <li><a href="#!">Site Map</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Corporate & Facilities</h3>
            <ul>
              <li><a href="#!">Corporate Tie-Ups</a></li>
              <li><a href="#!">Insurance Affiliations</a></li>
              <li><a href="#!">Biomedical Waste Management</a></li>
              <li><a href="#!">Our Doctors</a></li>
              <li><a href="#!">Health Checkup</a></li>
              <li><a href="#!">Initiatives</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>For Patients</h3>
            <ul>
              <li><a href="#!">Patient Info</a></li>
              <li><a href="#!">Procedure Cost</a></li>
              <li><a href="#!">Diseases & Treatments</a></li>
              <li><a href="#!">Surgery Care</a></li>
              <li><a href="#!">Know Your Medicine</a></li>
              <li><a href="#!">Patient Speak</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Education & Research</h3>
            <ul>
              <li><a href="#!">Medical Courses</a></li>
              <li><a href="#!">Paramedical Courses</a></li>
              <li><a href="#!">Student Experience</a></li>
              <li><a href="#!">Health Tips</a></li>
              <li><a href="#!">Special Case Studies</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>International Care</h3>
            <ul>
              <li><a href="#!">Why SriCare</a></li>
              <li><a href="#!">Patient Facilities</a></li>
              <li><a href="#!">Health Insurance</a></li>
              <li><a href="#!">Testimonials</a></li>
              <li><a href="#!">Locations</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2025. <span>SriCare Hospitals</span>. All Rights Reserved |{" "}
            <a href="#!">Terms & Conditions</a> |{" "}
            <a href="#!">Privacy Policy</a>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Careers;
