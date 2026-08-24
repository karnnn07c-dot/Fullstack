import React, { useEffect, useState } from "react";
import { fetchRegistrations } from "../services/api";

function RegistrationsModal({ event, onClose }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try { setRows(await fetchRegistrations(event._id, localStorage.getItem("token"))); }
      catch (e) { setError(e.message); }
    };
    load();
  }, [event._id]);

  return (
    <div className="custom-modal-overlay" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content modal-content-custom shadow-lg">
          <div className="modal-header-gradient"><h5 className="text-white fw-bold mb-0"><i className="bi bi-people me-2" />Registered Students — {event.title}</h5><button className="btn-close btn-close-white" onClick={onClose} /></div>
          <div className="modal-body p-4">
            {error && <div className="alert alert-danger">{error}</div>}
            {!error && !rows.length && <div className="text-center text-muted py-4">No registrations yet.</div>}
            {!error && rows.length > 0 && <div className="table-responsive"><table className="table align-middle"><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Student ID</th><th>Registered</th></tr></thead><tbody>{rows.map((r, i) => <tr key={r._id}><td>{i+1}</td><td>{r.studentName}</td><td>{r.studentEmail}</td><td>{r.studentId || "—"}</td><td>{new Date(r.createdAt).toLocaleString()}</td></tr>)}</tbody></table></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
export default RegistrationsModal;
