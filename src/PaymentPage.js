// src/PaymentPage.jsx
import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import "./PaymentPage.css";

export default function PaymentPage() {
  const { appointmentId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const details = location.state;

  const handlePayment = async () => {
    alert("Payment Successful!");

    // Start PDF download
    window.location.href = `http://127.0.0.1:8000/api/doctorprofile/download-prescription/${appointmentId}/`;

    // Redirect to Reception Dashboard after 2 seconds
    setTimeout(() => {
      navigate("/reception-dashboard");
    }, 2000);
  };

  if (!details) {
    return <h2>No Details Received. Try Again.</h2>;
  }

  return (
    <div className="payment-container">
      <h2>Payment Page</h2>

      <div className="payment-box">
        <h3>Patient Details</h3>
        <p><strong>Name:</strong> {details.name}</p>
        <p><strong>Problem:</strong> {details.problem}</p>
        <p><strong>Age:</strong> {details.age}</p>
        <p><strong>Date:</strong> {details.date}</p>
        <p><strong>Time:</strong> {details.time}</p>

        <h3>Prescription</h3>
        <p>{details.prescription}</p>

        <button className="pay-btn" onClick={handlePayment}>
          Pay Now ₹500
        </button>
      </div>
    </div>
  );
}
