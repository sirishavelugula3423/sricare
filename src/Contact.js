import React, { useState } from "react";
import "./Contact.css";

import Hitec from "./assets/Hitec-city.jpg";
import Malakpet from "./assets/Malakpet.jpg";
import Secunderabad from "./assets/Secunderabad.jpg";
import Somajiguda from "./assets/Somajiguda.jpg";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! We will contact you soon.");
  };

  return (
    <div className="contact-container">
      <h1 className="title">SriCare Hospital – Contact Us</h1>

      {/* CONTACT INFO + FORM */}
      <div className="contact-content">

        <div className="contact-info">
          <h2>📍 Hospital Address</h2>
          <p>SriCare Multi-Speciality Hospital</p>
          <p>Near Bus Stand, Hyderabad, Telangana</p>

          <h2>📞 Phone Numbers</h2>
          <p>Emergency: <b>+91 98765 43210</b></p>
          <p>Reception: <b>+91 91234 56789</b></p>

          <h2>📧 Email</h2>
          <p>sricarehospital@gmail.com</p>

          <h2>🕒 Timings</h2>
          <p>Mon – Sat: 8:00 AM – 8:00 PM</p>
          <p>Sunday: 10:00 AM – 2:00 PM</p>
        </div>

        <div className="contact-form">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              required
              onChange={handleChange}
            ></textarea>

            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>

      </div> {/* END contact-content */}

      {/* ✅ LOCATIONS SECTION MUST BE OUTSIDE contact-content */}
      <div className="locations-section">
        <h2 className="locations-title">Our Locations</h2>

        <div className="locations-row">

          <div className="location-card">
            <img src={Malakpet} alt="Malakpet" />
            <p>Malakpet</p>
          </div>

          <div className="location-card">
            <img src={Somajiguda} alt="Somajiguda" />
            <p>Somajiguda</p>
          </div>

          <div className="location-card">
            <img src={Secunderabad} alt="Secunderabad" />
            <p>Secunderabad</p>
          </div>

          <div className="location-card">
            <img src={Hitec} alt="Hitec City" />
            <p>Hitec City</p>
          </div>

        </div>
      </div>
      {/* FOOTER SECTION */}
<div className="footer">
  <div className="footer-content">

    <div className="footer-section">
      <h3>SriCare Hospital</h3>
      <p>World-class healthcare with advanced treatment & expert doctors.</p>
      <p><b>Address:</b> Hyderabad, Telangana</p>
      <p><b>Phone:</b> +91 98765 43210</p>
      <p><b>Email:</b> sricarehospital@gmail.com</p>
    </div>

    <div className="footer-section">
      <h3>Quick Links</h3>
      <ul>
        <li>Home</li>
        <li>About Us</li>
        <li>Specialities</li>
        <li>Contact</li>
        <li>Appointments</li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Follow Us</h3>
      <div className="social-icons">
        <span>📘</span>
        <span>📸</span>
        <span>▶️</span>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    © {new Date().getFullYear()} SriCare Hospital. All Rights Reserved.
  </div>
</div>

    </div>
  );
}
