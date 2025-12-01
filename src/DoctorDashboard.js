// src/DoctorDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./DoctorDashboard.css";

export default function DoctorDashboard() {
  const doctorId = localStorage.getItem("doctor_id");
  const doctorName = localStorage.getItem("doctor_name");

  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doctorId) {
      setPatients([]);
      setLoading(false);
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/api/doctor-patients/${doctorId}/`)
      .then((res) => setPatients(res.data || []))
      .catch(() => setPatients([]))
      .finally(() => setLoading(false));
  }, [doctorId]);

  const formatTime = (timeString) => {
    if (!timeString) return "";
    const [hourStr, minute] = timeString.split(":");
    let hour = parseInt(hourStr, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  };

  if (!doctorId) {
    return <h2>Please login as doctor</h2>;
  }

  return (
    <div className="doctor-dashboard">
      <h2>Welcome Dr. {doctorName}</h2>
      <h3>Assigned Patients</h3>

      {loading ? (
        <p>Loading assigned patients...</p>
      ) : (
        <table className="patient-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Patient Name</th>
              <th>Problem</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.length > 0 ? (
              patients.map((p, index) => (
                <tr key={p.appointment_id}>
                  <td>{index + 1}</td>
                  <td>{p.patient_name}</td>
                  <td>{p.problem}</td>
                  <td>{p.date}</td>
                  <td>{formatTime(p.time)}</td>

                  <td>
                    {p.status === "completed" ? (
                      <span style={{ color: "green", fontWeight: "bold" }}>
                        Completed
                      </span>
                    ) : (
                      <span style={{ color: "orange", fontWeight: "bold" }}>
                        Pending
                      </span>
                    )}
                  </td>

                  <td>
                    <button
                      className="check-btn"
                      onClick={() =>
                        navigate(`/doctor/patient/${p.appointment_id}`)
                      }
                    >
                      ✔ Check
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-data">
                  No Assigned Patients
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
