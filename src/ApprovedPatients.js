import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoArrowBackCircle } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import "./PatientsList.css";

export default function ApprovedPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApprovedPatients = async () => {
      try {
        const res = await axios.get(
          "http://127.0.0.1:8000/api/patients/approved/"
        );
        setPatients(res.data);
      } catch (err) {
        alert("Error loading approved patients");
      } finally {
        setLoading(false);
      }
    };

    fetchApprovedPatients();
  }, []);

  return (
    <div className="patients-container">

      {/* 🔙 Small Corner Back Button */}
      <IoArrowBackCircle
        className="small-back-btn"
        onClick={() => navigate("/reception-dashboard")}
        style={{
          fontSize: "40px",
          color: "#007bff",
          cursor: "pointer",
          position: "absolute",
          top: "20px",
          left: "20px"
        }}
      />
<h2 className="page-title">Approved Patients</h2>


      {loading ? (
        <p>Loading...</p>
      ) : patients.length === 0 ? (
        <p>No approved patients found.</p>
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
                <td className="approved">APPROVED</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
