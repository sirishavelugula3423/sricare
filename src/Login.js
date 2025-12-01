import React, { useState } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ----- ADMIN LOGIN -----
    if (form.email === "admin@gmail.com" && form.password === "123456") {
      alert("Admin Login Successful!");
        localStorage.setItem("admin", "true");   // ADD THIS
      navigate("/reception-dashboard");
      return;
    }

    // ----- DOCTOR LOGIN -----
    try {
      console.log("Sending login request:", form);

      const res = await axios.post(
        "http://127.0.0.1:8000/api/doctorprofile/login/",
        {
          email: form.email,
          password: form.password,
        }
      );

      console.log("Login success:", res.data);

      localStorage.setItem("doctor_id", res.data.doctor_id);
      localStorage.setItem("doctor_name", res.data.doctor_name);

      alert("Doctor Login Successful!");
      navigate("/doctor-dashboard");
      return;

    } catch (err) {
      console.error("Login error response:", err.response?.data);
      alert(err.response?.data?.error || "Invalid Email or Password");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
