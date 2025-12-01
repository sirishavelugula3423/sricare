// src/App.js

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LandingPage from "./LandingPage";
import About from "./About";
import Locations from "./Locations";
import Specialities from "./Specialities";
import Careers from "./Careers";
import Contact from "./Contact";

import Login from "./Login";
import ReceptionDashboard from "./ReceptionDashboard";

import AddPatient from "./AddPatient";
import AllPatients from "./AllPatients";
import PatientDetails from "./PatientDetails";
import ApprovedPatients from "./ApprovedPatients";
import RejectedPatients from "./RejectedPatients";
import AllDoctors from "./AllDoctors";

import AllAppointments from "./AllAppointments";
import AddDoctor from "./AddDoctor";
import EditDoctor from "./EditDoctor";
import DoctorDashboard from "./DoctorDashboard";
import DoctorPatientDetails from "./DoctorPatientDetails";

import PaymentPage from "./PaymentPage";

function App() {
  // -----------------------------
  // LOGIN GUARDS
  // -----------------------------

  // Admin must have this key:
  const AdminPrivate = ({ children }) => {
    const isAdmin = localStorage.getItem("admin") === "true";
    return isAdmin ? children : <Navigate to="/" replace />;
  };

  // Doctor must have doctor_id:
  const DoctorPrivate = ({ children }) => {
    const isDoctor = localStorage.getItem("doctor_id");
    return isDoctor ? children : <Navigate to="/" replace />;
  };

  return (
    <Router>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/specialities" element={<Specialities />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/login" element={<Login />} />

        {/* ADMIN PROTECTED ROUTES */}
        <Route
          path="/reception-dashboard"
          element={
            <AdminPrivate>
              <ReceptionDashboard />
            </AdminPrivate>
          }
        />

        <Route
          path="/add-patient"
          element={
            <AdminPrivate>
              <AddPatient />
            </AdminPrivate>
          }
        />

        <Route
          path="/patients"
          element={
            <AdminPrivate>
              <AllPatients />
            </AdminPrivate>
          }
        />

        <Route
          path="/patient/:id"
          element={
            <AdminPrivate>
              <PatientDetails />
            </AdminPrivate>
          }
        />

        <Route
          path="/approved-patients"
          element={
            <AdminPrivate>
              <ApprovedPatients />
            </AdminPrivate>
          }
        />

        <Route
          path="/rejected-patients"
          element={
            <AdminPrivate>
              <RejectedPatients />
            </AdminPrivate>
          }
        />

        <Route
          path="/all-doctors"
          element={
            <AdminPrivate>
              <AllDoctors />
            </AdminPrivate>
          }
        />

        <Route
          path="/add-doctor"
          element={
            <AdminPrivate>
              <AddDoctor />
            </AdminPrivate>
          }
        />

        <Route
          path="/edit-doctor/:id"
          element={
            <AdminPrivate>
              <EditDoctor />
            </AdminPrivate>
          }
        />

        <Route
          path="/all-appointments"
          element={
            <AdminPrivate>
              <AllAppointments />
            </AdminPrivate>
          }
        />

        <Route
          path="/payment/:appointmentId"
          element={
            <AdminPrivate>
              <PaymentPage />
            </AdminPrivate>
          }
        />

        {/* DOCTOR PROTECTED ROUTES */}
        <Route
          path="/doctor-dashboard"
          element={
            <DoctorPrivate>
              <DoctorDashboard />
            </DoctorPrivate>
          }
        />

        <Route
          path="/doctor/patient/:id"
          element={
            <DoctorPrivate>
              <DoctorPatientDetails />
            </DoctorPrivate>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;
