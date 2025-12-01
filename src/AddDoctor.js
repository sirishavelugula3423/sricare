import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddDoctor.css";
import { IoArrowBackCircle } from "react-icons/io5";
import background from "./assets/background.jpg";

export default function AddDoctor() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    doctor_id: "",
    name: "",
    specialization: "",
    email: "",
    password: "",
    age: "",
    phone: "",
  });

  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});

  // ---------------- VALIDATION FUNCTION ----------------
  const validateForm = () => {
    let newErrors = {};

    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) newErrors[key] = `${key} is required`;
    });

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email with @";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!/^\d{10,}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be at least 10 digits";
    }

    if (Number(formData.age) < 21 || Number(formData.age) > 80) {
      newErrors.age = "Age must be between 21 and 80";
    }

    if (profile) {
      const allowed = ["image/jpeg", "image/png"];
      if (!allowed.includes(profile.type)) {
        newErrors.profile = "Only JPG or PNG allowed";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // -----------------------------------------------------

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => setProfile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      alert("Please fix validation errors");
      return;
    }

    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (profile) data.append("profile", profile);

    try {
      await axios.post("http://127.0.0.1:8000/api/doctorprofile/add/", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Doctor added successfully!");
      navigate("/reception-dashboard");

    } catch (error) {
      console.log(error.response?.data);
      if (error.response?.data?.profile) {
        alert("This profile image already exists!");
      } else {
        alert("Failed to add doctor");
      }
    }
  };

  return (
    <div
      className="add-doctor-container"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* HEADER CENTERED */}
      <div className="header-row">
        <IoArrowBackCircle
          className="small-back-btn"
          onClick={() => navigate("/reception-dashboard")}
        />
        <h1 className="form-title">Add Doctor</h1>
      </div>

      {/* CENTERED FORM */}
      <form onSubmit={handleSubmit} className="doctor-form">
        <label>Doctor ID</label>
        <input name="doctor_id" onChange={handleChange} />
        {errors.doctor_id && <p className="error">{errors.doctor_id}</p>}

        <label>Name</label>
        <input name="name" onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Specialization</label>
        <input name="specialization" onChange={handleChange} />
        {errors.specialization && <p className="error">{errors.specialization}</p>}

        <label>Email</label>
        <input name="email" type="email" onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Password</label>
        <input name="password" type="password" onChange={handleChange} />
        {errors.password && <p className="error">{errors.password}</p>}

        <label>Age</label>
        <input name="age" type="number" onChange={handleChange} />
        {errors.age && <p className="error">{errors.age}</p>}

        <label>Phone</label>
        <input name="phone" onChange={handleChange} />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <label>Profile Image</label>
        <input type="file" onChange={handleFile} />
        {errors.profile && <p className="error">{errors.profile}</p>}

        <button className="add-btn">Add Doctor</button>
      </form>
    </div>
  );
}
