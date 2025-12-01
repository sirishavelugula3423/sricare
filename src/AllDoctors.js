// src/AllDoctors.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./AllDoctors.css";

export default function AllDoctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  // Fetch all doctors
  const fetchDoctors = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/doctorprofile/all/"
      );
      setDoctors(res.data);
    } catch (error) {
      console.log("Error fetching doctors:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  // Delete doctor
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/doctorprofile/delete/${id}/`
      );
      fetchDoctors();
    } catch (error) {
      alert("Delete failed!");
    }
  };

  return (
    <div className="doctor-list-container">

      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate("/reception-dashboard")}
      >
        ← Back To Dashboard
      </button>

      <h2>All Doctors</h2>

      <table className="doctor-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Doctor ID</th>
            <th>Name</th>
            <th>Specialization</th>
            <th>Age</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td>
                <img
                  src={
                    doc.profile
                      ? `http://127.0.0.1:8000${doc.profile}`
                      : "https://cdn-icons-png.flaticon.com/512/387/387561.png"
                  }
                  alt="doctor"
                  className="doctor-image"
                />
              </td>

              <td>{doc.doctor_id}</td>
              <td>{doc.name}</td>
              <td>{doc.specialization}</td>
              <td>{doc.age}</td>
              <td>{doc.phone}</td>
              <td>{doc.email}</td>

              <td>
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/edit-doctor/${doc.id}`)}
                >
                  <FaEdit />
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(doc.id)}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
