// src/EditDoctor.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    email: "",
    age: "",
    phone: "",
  });

  // Get doctor by ID
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/doctorprofile/all/")
      .then((res) => {
        const doctor = res.data.find((d) => d.id === Number(id));
        if (doctor) setFormData(doctor);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Input change handler
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update doctor
  const handleUpdate = async () => {
    try {
      const updateData = { ...formData };
      delete updateData.profile; // image removed from update

      await axios.put(
        `http://127.0.0.1:8000/api/doctorprofile/update/${id}/`,
        updateData,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      alert("Doctor updated successfully!");
      navigate("/all-doctors");

    } catch (error) {
      console.log(error);
      alert("Update failed!");
    }
  };

  return (
    <div className="edit-doctor-container">
      <h2>Edit Doctor</h2>

      <label>Name</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} />

      <label>Specialization</label>
      <input
        type="text"
        name="specialization"
        value={formData.specialization}
        onChange={handleChange}
      />

      <label>Email</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} />

      <label>Age</label>
      <input type="number" name="age" value={formData.age} onChange={handleChange} />

      <label>Phone</label>
      <input type="text" name="phone" value={formData.phone} onChange={handleChange} />

      <button className="update-btn" onClick={handleUpdate}>
        Update Doctor
      </button>
    </div>
  );
}
