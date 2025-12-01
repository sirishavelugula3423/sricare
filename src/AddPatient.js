import React, { useState } from "react";
import axios from "axios";
import "./AddPatient.css";
import { useNavigate } from "react-router-dom";
import { IoArrowBackCircle } from "react-icons/io5";

export default function AddPatient() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    description: "",
    age: "",
    blood_group: "",
  });

  const [reportFile, setReportFile] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setReportFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    if (reportFile) fd.append("report", reportFile);

    try {
      await axios.post("http://127.0.0.1:8000/api/patients/add/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Patient Added Successfully!");
      navigate("/patients");
    } catch (err) {
      console.log(err);
      alert("Error adding patient");
    }
  };

  return (
    <div className="add-container">

      {/* 🔙 Small Corner Back Button */}
      <IoArrowBackCircle
        className="small-back-btn"
        onClick={() => navigate("/reception-dashboard")}
      />

      <h2>Add Patient</h2>

      <form onSubmit={handleSubmit} className="add-form">
        <input name="name" placeholder="Name" required onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" required onChange={handleChange} />
        <input name="phone" placeholder="Phone" required onChange={handleChange} />
        <input name="location" placeholder="Location" required onChange={handleChange} />
        <input name="age" type="number" placeholder="Age" required onChange={handleChange} />
        <input name="blood_group" placeholder="Blood Group" required onChange={handleChange} />

        <textarea
          name="description"
          placeholder="Description"
          required
          onChange={handleChange}
        />

        <label>Upload Old Reports:</label>
        <input type="file" onChange={handleFileChange} />

        <button type="submit">Add Patient</button>
      </form>
    </div>
  );
}
