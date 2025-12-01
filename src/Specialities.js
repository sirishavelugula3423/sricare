import React, { useState } from "react";
import "./Specialities.css";

export default function Specialities() {
  const specialities = [
    "Arthroscopy & Sports Medicine", "Bariatric Surgery", "Cardiology", "Child Development Center",
    "Critical Care", "CT Surgery", "Dental Surgery", "Dermatology", "Emergency Services",
    "Endocrinology", "ENT", "Fetal Medicine", "Gastroenterology", "General Medicine",
    "General Surgery", "Gynaecology & Obstetrics", "Hematology & BMT", "Heart and Lung Transplant",
    "Hepatology", "Infectious Diseases", "Interventional Radiology", "Liver Transplant",
    "Lung Transplant", "Medical Gastroenterology", "Medical Oncology", "Mother & Child",
    "Movement Disorders", "Multiorgan Transplant", "Nephrology", "Neuro Science",
    "Nuclear Medicine", "Nutrition and Dietetics", "Oncology", "Ophthalmology",
    "Orthopedics", "Pain Medicine", "Parkinson’s Center", "Pediatrics",
    "Pediatric Cardiology", "Pediatric Neurology", "Pediatric Orthopedics",
    "Pediatric Surgery", "Pediatric Urology", "Pancreas Transplantation", "Physiotherapy",
    "Plastic Surgery", "Psychiatry", "Pulmonology", "Radiology", "Renal",
    "Rheumatology", "Robotic Science", "Robotic Thoracic Surgery", "Radiation Oncology",
    "Spine Surgery", "Surgical Gastroenterology", "Surgical Oncology", "Urology", "Vascular Surgery"
  ];

  const [formData, setFormData] = useState({ fullName: "", phone: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Request Submitted Successfully!");
  };

  return (
    <div className="page-container">
      
      {/* Header */}
      <div className="header">
        <h1>SriCare Hospital – Specialities</h1>
        <p>World-Class Medical Expertise You Can Trust</p>
      </div>

      {/* Specialities Grid */}
      <div className="specialities-section">
        <h2>Centers of Excellence</h2>

        <div className="speciality-grid">
          {specialities.map((item, index) => (
            <div key={index} className="speciality-card">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-section">
        <h2>FAQ’s</h2>

        <div className="faq-list">
          <FAQ
            question="Why Choose SriCare Hospitals?"
            answer="SriCare Hospitals provide world-class healthcare backed by expert doctors, advanced equipment, and high-quality patient care services."
          />
          <FAQ question="When should you go to hospital?" answer="Visit a hospital when symptoms are severe, persistent, or when emergency care is needed." />
          <FAQ question="How to find the best hospital?" answer="Check doctor expertise, patient reviews, facilities, and accreditation." />
          <FAQ question="What is a multispeciality hospital?" answer="A hospital offering expert treatment across multiple medical departments." />
        </div>
      </div>

      {/* Callback Form */}
      <div className="callback-section">
        <div className="callback-box">
          <h2>Get a Call Back</h2>

          <form onSubmit={handleSubmit} className="callback-form">
            <input
              type="text"
              placeholder="Full Name*"
              required
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
            <input
              type="tel"
              placeholder="Phone Number*"
              required
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <button>Submit</button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h3>About SriCare</h3>
            <ul>
              <li>Overview</li>
              <li>Awards</li>
              <li>News</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              <li>Diagnostics</li>
              <li>Health Checkup</li>
              <li>Procedure Cost</li>
              <li>Facilities</li>
            </ul>
          </div>

          <div>
            <h3>Locations</h3>
            <ul>
              <li>Secunderabad</li>
              <li>Somajiguda</li>
              <li>Malakpet</li>
              <li>Hitech City</li>
            </ul>
          </div>

          <div>
            <h3>Corporate</h3>
            <ul>
              <li>Insurance</li>
              <li>Affiliations</li>
              <li>Careers</li>
              <li>Site Map</li>
            </ul>
          </div>
        </div>

        <p className="footer-bottom">
          © 2025 SriCare Hospital. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

function FAQ({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item" onClick={() => setOpen(!open)}>
      <div className="faq-header">
        <h3>{question}</h3>

        <span className={`arrow ${open ? "rotate" : ""}`}>
          ▼
        </span>
      </div>

      {open && <p className="faq-answer">{answer}</p>}
    </div>
  );
}
