//   import React, { useEffect, useState } from "react";
//   import axios from "axios";
//   import jsPDF from "jspdf";
//   import autoTable from "jspdf-autotable";

//   import "./Billing.css";
//   import scanner from "./assets/scanner.jpg";
//   import PatientSidebar from "./PatientSidebar";

//   export default function Billing() {
//     const user = JSON.parse(localStorage.getItem("loggedInUser"));
//     const userId = user ? user.id : null;

//     const [bill, setBill] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [showSuccess, setShowSuccess] = useState(false);
//     const [patientName, setPatientName] = useState("");

//     useEffect(() => {
//       if (!userId) return;

//       // Fetch patient details
//       axios
//         .get(`http://127.0.0.1:8000/api/member/${userId}/`)
//         .then((res) => setPatientName(res.data.name))
//         .catch(() => console.log("Could not fetch patient name"));

//       // Fetch appointments
//       axios
//         .get(`http://127.0.0.1:8000/api/patient/${userId}/appointments/`)
//         .then((res) => {
//           const approved = res.data.find((a) => a.status === "Approved");

//           if (!approved) {
//             setBill(null);
//             setLoading(false);
//             return;
//           }

//           // Fetch bill
//           axios
//             .get(`http://127.0.0.1:8000/api/bill/${approved.id}/`)
//             .then((billRes) => {
//               setBill(billRes.data);
//               setLoading(false);
//             })
//             .catch(() => setLoading(false));
//         })
//         .catch(() => setLoading(false));
//     }, [userId]);

//     // Download Receipt
//     const downloadReceipt = () => {
//       const doc = new jsPDF();
//       const date = new Date().toLocaleString();

//       doc.setFontSize(20);
//       doc.text("City Care Hospital", 70, 15);

//       doc.setFontSize(12);
//       doc.text("Payment Receipt", 85, 25);
//       doc.line(10, 30, 200, 30);

//       autoTable(doc, {
//         startY: 40,
//         head: [["Field", "Details"]],
//         body: [
//           ["Receipt ID", bill.id],
//           ["Appointment ID", bill.appointment],
//           ["Patient Name", patientName],
//           ["Amount Paid", `₹ ${bill.amount}`],
//           ["Payment Status", "PAID"],
//           ["Payment Date", date],
//         ],
//       });

//       doc.setFontSize(22);
//       doc.setTextColor(0, 180, 0);
//       doc.text("PAID ✔", 150, 90);

//       doc.setFontSize(10);
//       doc.setTextColor(80);
//       doc.text(
//         "This is a system-generated receipt and does not require signature.",
//         20,
//         145
//       );

//       doc.text("Thank you for your payment!", 20, 155);

//       doc.save(`receipt_${bill.id}.pdf`);
//     };

//     // Handle Payment
//     const handlePayment = () => {
//   if (!bill) return;

//   axios
//     .post(`http://127.0.0.1:8000/api/bill/pay/${bill.appointment}/`)
//     .then(() => {
//       // Save payment success to localStorage
//       localStorage.setItem("payment_done", "true");

//       setShowSuccess(true);
//       setBill((prev) => ({ ...prev, paid: true }));

//       setTimeout(() => setShowSuccess(false), 2400);
//     })
//     .catch(() => alert("Payment failed — try again."));
// };


//     if (loading) return <p style={{ padding: 20 }}>Loading billing info...</p>;

//     return (
//       <div className="patient-dashboard-container">
//         <PatientSidebar />

//         <div className="dashboard-main">
//           <h2 className="billing-title">Billing & Payments</h2>

//           {!bill ? (
//             <p>No approved appointment found.</p>
//           ) : (
//             <>
//               <div className="scanner-wrapper">
//                 <img src={scanner} alt="Scanner" className="scanner-image" />
//               </div>

//               <div className="billing-card">
//                 <p>
//                   <b>Patient Name:</b> {patientName}
//                 </p>

//                 <p>
//                   <b>Appointment ID:</b> {bill.appointment}
//                 </p>

//                 <p>
//                   <b>Amount:</b> ₹{bill.amount}
//                 </p>

//                 <p>
//                   <b>Status:</b>{" "}
//                   {bill.paid ? (
//                     <span className="status-paid">Paid ✔</span>
//                   ) : (
//                     <span className="status-pending">Pending ❗</span>
//                   )}
//                 </p>

//                 {!bill.paid && (
//                   <button className="billing-pay-btn" onClick={handlePayment}>
//                     Pay Now
//                   </button>
//                 )}

//                 {bill.paid && (
//                   <>
//                     <p className="paid-message">🎉 Your payment is completed!</p>

//                     <button
//                       className="billing-download-btn"
//                       onClick={downloadReceipt}
//                     >
//                       Download Receipt (PDF)
//                     </button>
//                   </>
//                 )}
//               </div>
//             </>
//           )}
//         </div>

//         {showSuccess && <PaymentSuccessOverlay />}
//       </div>
//     );
//   }

//   function PaymentSuccessOverlay() {
//     return (
//       <div className="payment-success-overlay">
//         <div className="success-card">
//           <h3>Payment Successful 🎉</h3>
//           <p>Your payment was completed.</p>
//         </div>
//       </div>
//     );
//   }
