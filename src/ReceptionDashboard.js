import React from "react";
import "./ReceptionDashboard.css";
import { useNavigate } from "react-router-dom";

import { FaWheelchair, FaUserMd, FaCheck, FaTimes } from "react-icons/fa";
import { MdAppRegistration, MdMessage, MdReport } from "react-icons/md";
import { IoPersonAddSharp, IoPeopleSharp } from "react-icons/io5";
import { IoArrowBackCircle } from "react-icons/io5"; // back icon

export default function ReceptionDashboard() {
  const navigate = useNavigate();

  return (
    <div className="reception-container">

      {/* 🔙 Small Corner Back Button */}
      <IoArrowBackCircle
        className="small-back-btn"
        onClick={() => navigate("/login")}
      />

      <h2 className="title">Dashboard</h2>

      <div className="grid-box">
        <div className="box red" onClick={() => navigate("/add-patient")}>
          <FaWheelchair className="icon" />
          <p>Add Patients</p>
        </div>

        <div className="box blue" onClick={() => navigate("/patients")}>
          <IoPeopleSharp className="icon" />
          <p>All Patients</p>
        </div>

        <div className="box blue" onClick={() => navigate("/all-doctors")}>
          <FaUserMd className="icon" />
          <p>All Doctors</p>
        </div>

        <div className="box red" onClick={() => navigate("/add-doctor")}>
          <IoPersonAddSharp className="icon" />
          <p>Add Doctor</p>
        </div>

        <div className="box yellow" onClick={() => navigate("/all-appointments")}>
          <MdAppRegistration className="icon" />
          <p>All Appointments</p>
        </div>

        <div className="box green" onClick={() => navigate("/approved-patients")}>
          <FaCheck className="icon" />
          <p>Approved Patients</p>
        </div>

        <div className="box blue" onClick={() => navigate("/rejected-patients")}>
          <FaTimes className="icon" />
          <p>Rejected Patients</p>
        </div>

        <div className="box red" onClick={() => navigate("/send-message")}>
          <MdMessage className="icon" />
          <p>Send Message</p>
        </div>

        <div className="box yellow" onClick={() => navigate(`/payment/5`)}>
          <MdReport className="icon" />
          <p>Payments & Prescription</p>
        </div>
      </div>
    </div>
  );
}
