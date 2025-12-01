// src/AllAppointments.jsx
import React, { useEffect, useState } from "react";
import { IoArrowBackCircle } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

export default function AllAppointments() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/appointments/")
      .then((res) => res.json())
      .then((data) => {
        setAppointments(data || []);
      })
      .catch((err) => {
        console.error("Failed to load appointments:", err);
        setAppointments([]);
      });
  }, []);

  return (
    <div style={{ position: "relative", padding: "20px" }}>
      
      {/* 🔙 Back Button */}
      <IoArrowBackCircle
        onClick={() => navigate("/reception-dashboard")}
        style={{
          fontSize: "40px",
          color: "#007bff",
          cursor: "pointer",
          position: "absolute",
          top: "10px",
          left: "10px"
        }}
      />

      {/* Center Heading */}
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        All Appointments
      </h1>

      {appointments.length === 0 ? (
        <p style={{ textAlign: "center" }}>No Appointments Found</p>
      ) : (
        <table border="1" style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Problem</th>
              <th>Date</th>
              <th>Time</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id}>
                <td>{appt.id}</td>
                <td>{appt.patient_name}</td>
                <td>{appt.problem}</td>
                <td>{appt.date}</td>
                <td>{appt.time}</td>
                <td>{appt.doctor_name}</td>
                <td>{appt.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
