import React, { useEffect, useState } from "react";
import { createEvent, updateEvent } from "../services/api";

const blank = { title: "", category: "Technical", dateTime: "", capacity: "", location: "", description: "", imageUrl: "" };

function toLocalInput(value) {
  if (!value) return "";
  const d = new Date(value);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function CreateEventModal({ showCreateEvent, setShowCreateEvent, onEventSaved, editEvent }) {
  const [form, setForm] = useState(blank);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (showCreateEvent) {
      setForm(editEvent ? { ...editEvent, dateTime: toLocalInput(editEvent.dateTime), capacity: editEvent.capacity } : blank);
    }
  }, [showCreateEvent, editEvent]);

  if (!showCreateEvent) return null;

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login as admin first.");
    try {
      setLoading(true);
      const payload = { ...form, capacity: Number(form.capacity) };
      const saved = editEvent ? await updateEvent(editEvent._id, payload, token) : await createEvent(payload, token);
      onEventSaved(saved);
      setShowCreateEvent(false);
    } catch (error) {
      alert(error.message);
    } finally { setLoading(false); }
  };

  return (
    <div className="custom-modal-overlay" onClick={() => !loading && setShowCreateEvent(false)}>
      <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content modal-content-custom shadow-lg">
          <div className="modal-header-gradient"><h5 className="modal-title fw-bold text-white"><i className="bi bi-calendar-plus me-2" />{editEvent ? "Edit Event" : "Host New Campus Event"}</h5><button className="btn-close btn-close-white" onClick={() => setShowCreateEvent(false)} disabled={loading} /></div>
          <div className="modal-body p-4">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-8"><label className="form-label fw-semibold small">Event Title</label><input className="form-control" value={form.title} onChange={(e) => set("title", e.target.value)} required /></div>
                <div className="col-md-4"><label className="form-label fw-semibold small">Category</label><select className="form-select" value={form.category} onChange={(e) => set("category", e.target.value)}><option>Technical</option><option>Hackathon</option><option>Webinar</option><option>Cultural</option></select></div>
                <div className="col-md-6"><label className="form-label fw-semibold small">Date & Time</label><input type="datetime-local" className="form-control" value={form.dateTime} onChange={(e) => set("dateTime", e.target.value)} required /></div>
                <div className="col-md-6"><label className="form-label fw-semibold small">Capacity</label><input type="number" min="1" className="form-control" value={form.capacity} onChange={(e) => set("capacity", e.target.value)} required /></div>
                <div className="col-12"><label className="form-label fw-semibold small">Venue / Location</label><input className="form-control" value={form.location} onChange={(e) => set("location", e.target.value)} required /></div>
                <div className="col-12"><label className="form-label fw-semibold small">Description</label><textarea className="form-control" rows="3" value={form.description} onChange={(e) => set("description", e.target.value)} required /></div>
                <div className="col-12"><label className="form-label fw-semibold small">Image URL <span className="text-muted">(optional)</span></label><input type="url" className="form-control" value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} /></div>
              </div>
              <div className="mt-4 text-end"><button type="button" className="btn btn-light me-2" onClick={() => setShowCreateEvent(false)} disabled={loading}>Cancel</button><button className="btn btn-gradient-primary px-4" disabled={loading}>{loading ? "Saving..." : editEvent ? "Save Changes" : "Publish Event"}</button></div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateEventModal;
