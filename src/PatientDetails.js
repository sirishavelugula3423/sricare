import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PatientDetails.css";

export default function PatientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const BASE_URL = "http://127.0.0.1:8000/api";

  const [patient, setPatient] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [assignData, setAssignData] = useState({
    doctor_id: "",
    date: "",
    time: "",
  });

  // ---------------- LOAD PATIENT -----------------
  const loadPatient = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/patients/${id}/`);
      setPatient(res.data || {});
    } catch (err) {
      console.log("Error loading patient:", err);
    }
  }, [id]);

  // ---------------- LOAD DOCTORS -----------------
const loadDoctors = useCallback(async () => {
  try {
    const res = await axios.get(`${BASE_URL}/doctorprofile/doctors/`);
    setDoctors(res.data || []);
  } catch (err) {
    console.log("Error loading doctors:", err);
  }
}, []);
  // ---------------- LOAD APPOINTMENTS -----------------
  const loadAppointments = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/appointments/patient/${id}/`);
      setAppointments(res.data || []);
    } catch (err) {
      console.log("Error loading appointments:", err);
    }
  }, [id]);

  // ---------------- USE EFFECT -----------------
  useEffect(() => {
    loadPatient();
    loadDoctors();
    loadAppointments();
  }, [loadPatient, loadDoctors, loadAppointments]);

  // ---------------- ASSIGN DOCTOR FUNCTION -----------------
  const assignDoctor = async () => {
    if (!assignData.doctor_id || !assignData.date || !assignData.time) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(`${BASE_URL}/assign-doctor/`, {
        patient_id: Number(id),
        doctor_id: Number(assignData.doctor_id),
        date: assignData.date,
        time: assignData.time,
      });

      alert("Doctor Assigned Successfully!");
      navigate("/reception-dashboard");
    } catch (err) {
      console.log("ASSIGN ERROR:", err.response?.data || err);
      alert("Error assigning doctor.");
    }
  };

  // ---------------- RETURN UI -----------------
  return (
    <div className="patient-details-container">
      {/* LEFT PANEL */}
      <div className="left-panel">
        <h3 className="section-title">Patient Details</h3>

        <img
          src="https://cdn-icons-png.flaticon.com/512/2922/2922510.png"
          alt="profile"
          className="profile-img"
        />

        <div className="details-box">
          <p><strong>ID:</strong> {patient.id}</p>
          <p><strong>Name:</strong> {patient.name}</p>
          <p><strong>Phone:</strong> {patient.phone}</p>
          <p><strong>Email:</strong> {patient.email}</p>
          <p><strong>Age:</strong> {patient.age}</p>
          <p><strong>Blood Group:</strong> {patient.blood_group}</p>
          <p><strong>Location:</strong> {patient.location}</p>
          <p><strong>Description:</strong> {patient.description}</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <h3 className="section-title">Assign Doctor</h3>

        <div className="assign-box">
          <select
            value={assignData.doctor_id}
            onChange={(e) =>
              setAssignData({ ...assignData, doctor_id: e.target.value })
            }
          >
            <option value="">Select Doctor</option>

            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.specialization}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={assignData.date}
            onChange={(e) =>
              setAssignData({ ...assignData, date: e.target.value })
            }
          />

          <input
            type="time"
            value={assignData.time}
            onChange={(e) =>
              setAssignData({ ...assignData, time: e.target.value })
            }
          />

          <button className="assign-btn" onClick={assignDoctor}>
            Assign
          </button>
        </div>

        <h3 className="section-title">Appointment History</h3>

        <table className="appointment-table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No Appointments Found
                </td>
              </tr>
            ) : (
              appointments.map((a) => (
                <tr key={a.id}>
                  <td>{a.doctor_name}</td>
                  <td>{a.date}</td>
                  <td>{a.time}</td>
                  <td>
                    <span className={`status-badge status-${a.status}`}>
                      {String(a.status).toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
