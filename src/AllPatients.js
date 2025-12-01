// src/AllPatients.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./AllPatients.css";
import { IoArrowBackCircle } from "react-icons/io5";

export default function AllPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const BASE_URL = "http://127.0.0.1:8000/api";

  const loadPatients = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/patients/`);
      setPatients(res.data);
    } catch (err) {
      console.error("Error fetching patients:", err);
      alert("Failed to load patients.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const approvePatient = async (id) => {
    if (!window.confirm("Approve this patient?")) return;

    try {
      await axios.post(`${BASE_URL}/patients/${id}/approve/`);
      alert("Patient Approved");
      loadPatients();
    } catch (err) {
      console.error("Approve error:", err);
      alert("Failed to approve patient.");
    }
  };

  const rejectPatient = async (id) => {
    if (!window.confirm("Reject this patient?")) return;

    try {
      await axios.post(`${BASE_URL}/patients/${id}/reject/`);
      alert("Patient Rejected");
      loadPatients();
    } catch (err) {
      console.error("Reject error:", err);
      alert("Failed to reject patient.");
    }
  };

  return (
    <div className="patients-container">

      {/* 🔙 Small Back Button */}
      <IoArrowBackCircle
        className="small-back-btn"
        onClick={() => navigate("/reception-dashboard")}
      />

      <h2>All Patients</h2>

      {loading ? (
        <p>Loading patients...</p>
      ) : patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Location</th>
              <th>Status</th>
              <th>Action</th>
              <th>View</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.phone}</td>
                <td>{p.location}</td>

                <td>
                  <span
                    className={
                      p.status === "APPROVED"
                        ? "status approved"
                        : p.status === "REJECTED"
                        ? "status rejected"
                        : "status pending"
                    }
                  >
                    {p.status}
                  </span>
                </td>

                <td>
                  {p.status === "PENDING" ? (
                    <>
                      <button
                        className="btn approve"
                        onClick={() => approvePatient(p.id)}
                      >
                        Approve
                      </button>

                      <button
                        className="btn reject"
                        onClick={() => rejectPatient(p.id)}
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span>--</span>
                  )}
                </td>

                <td>
                  <Link className="view-btn" to={`/patient/${p.id}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
