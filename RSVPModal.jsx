import React, { useEffect, useState } from "react";

function RSVPModal({ showRSVP, setShowRSVP, event, onConfirm, loading }) {
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentId, setStudentId] = useState("");

  useEffect(() => {
    if (showRSVP) {
      setStudentName(""); setStudentEmail(""); setStudentId("");
    }
  }, [showRSVP, event?._id]);

  if (!showRSVP || !event) return null;

  const handleConfirm = () => {
    if (!studentName.trim()) return alert("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(studentEmail.trim())) return alert("Please enter a valid email address.");
    onConfirm({ studentName: studentName.trim(), studentEmail: studentEmail.trim(), studentId: studentId.trim() });
  };

  return (
    <div className="custom-modal-overlay" onClick={() => setShowRSVP(false)}>
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content modal-content-custom shadow-lg">
          <div className="modal-header-gradient">
            <h5 className="modal-title fw-bold text-white"><i className="bi bi-ticket-detailed me-2" />Reserve Your Seat</h5>
            <button type="button" className="btn-close btn-close-white" onClick={() => setShowRSVP(false)} />
          </div>
          <div className="modal-body p-4">
            <h6 className="fw-bold">{event.title}</h6>
            <p className="text-muted small">No student login is required. Enter your details to register.</p>
            <div className="mb-3"><label className="form-label fw-semibold small">Student Name</label><input className="form-control" value={studentName} onChange={(e) => setStudentName(e.target.value)} required /></div>
            <div className="mb-3"><label className="form-label fw-semibold small">Email</label><input type="email" className="form-control" value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} required /></div>
            <div className="mb-3"><label className="form-label fw-semibold small">Student ID <span className="text-muted">(optional)</span></label><input className="form-control" value={studentId} onChange={(e) => setStudentId(e.target.value)} /></div>
            <div className="alert alert-info py-2 small"><i className="bi bi-info-circle me-1" /> Capacity is checked on the server before registration is saved.</div>
            <button className="btn btn-gradient-primary w-100" onClick={handleConfirm} disabled={loading}>{loading ? "Registering..." : "Confirm Reservation"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RSVPModal;
