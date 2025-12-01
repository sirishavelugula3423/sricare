import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoArrowBackCircle } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import "./PatientsList.css";

export default function RejectedPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/patients/rejected/")
      .then((res) => {
        setPatients(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Error loading rejected patients");
        setLoading(false);
      });
  }, []);

  return (
    <div className="patients-container">

      {/* 🔙 Back Button (Top-Left Corner) */}
      <IoArrowBackCircle
        className="small-back-btn"
        onClick={() => navigate("/reception-dashboard")}
      />

     <h2 className="page-title">Rejected Patients</h2>


      {loading ? (
        <p>Loading...</p>
      ) : patients.length === 0 ? (
        <p>No rejected patients found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td>{p.location}</td>
                <td className="rejected">REJECTED</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
