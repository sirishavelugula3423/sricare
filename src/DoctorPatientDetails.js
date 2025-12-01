// src/DoctorPatientDetails.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DoctorPatientDetails.css";
import { useParams, useNavigate } from "react-router-dom";

export default function DoctorPatientDetails() {
  const { id } = useParams(); // appointment ID
  const navigate = useNavigate();

  const [details, setDetails] = useState(null);
  const [prescription, setPrescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [prescriptionSaved, setPrescriptionSaved] = useState(false);

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/doctorprofile/details/${id}/`)
      .then((res) => setDetails(res.data))
      .catch(() => setDetails(null))
      .finally(() => setLoading(false));
  }, [id]);

  const savePrescription = async () => {
    if (!prescription.trim()) {
      alert("Please write a prescription before saving.");
      return;
    }

    try {
      await axios.post(
        `http://127.0.0.1:8000/api/doctorprofile/save-prescription/${id}/`,
        { prescription }
      );

      setPrescriptionSaved(true);
      alert("Prescription Saved!");

      // Pass details to payment page
      navigate(`/payment/${id}`, {
        state: {
          ...details,
          prescription: prescription,
        },
      });

    } catch (err) {
      console.error(err);
      alert("Failed to save prescription");
    }
  };

  if (loading) return <h2>Loading...</h2>;
  if (!details) return <h2>Details not found</h2>;

  return (
    <div>
      {/* Header */}
      <div className="form-header">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2922/2922688.png"
          alt="patient icon"
          className="patient-icon"
        />
        <h2>Patient Details</h2>
        <p>Record of a patient's medical details</p>
      </div>

      <div className="form-container">
        {/* Patient Inputs */}
        <label className="form-label">Patient Name</label>
        <div className="form-row">
          <input type="text" value={details.name} readOnly />
          <input type="text" value="(No Last Name)" readOnly />
        </div>

        <label className="form-label">Problem</label>
        <input type="text" className="full-input" value={details.problem} readOnly />

        <label className="form-label">Age & Date</label>
        <div className="form-row">
          <input type="text" value={details.age} readOnly />
          <input type="text" value={details.date} readOnly />
        </div>

        <label className="form-label">Time</label>
        <input type="text" className="full-input" value={details.time} readOnly />

        {details.report && (
          <>
            <label className="form-label">Old Report</label>
            <a
              className="report-link"
              href={`http://127.0.0.1:8000${details.report}`}
              target="_blank"
              rel="noreferrer"
            >
              View Report
            </a>
          </>
        )}

        <label className="form-label">Write Prescription</label>
        <textarea
          className="prescription-area"
          placeholder="Type prescription here..."
          onChange={(e) => setPrescription(e.target.value)}
        />

        <button className="save-btn" onClick={savePrescription}>
          Save Prescription 
        </button>
      </div>
    </div>
  );
}
