import React from "react";

function AdminDashboard({ events, onAdd, onEdit, onDelete, onViewRegistrations }) {
  const totalRegistrations = events.reduce((sum, e) => sum + Number(e.registered || 0), 0);
  const totalCapacity = events.reduce((sum, e) => sum + Number(e.capacity || 0), 0);

  return (
    <section className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4"><div><h3 className="fw-bold mb-1">Admin Dashboard</h3><p className="text-muted mb-0">Manage events, capacity and registered students.</p></div><button className="btn btn-gradient-primary" onClick={onAdd}><i className="bi bi-plus-circle me-1" />Add Event</button></div>
      <div className="row g-3 mb-4">
        <div className="col-md-4"><div className="stats-card text-dark bg-white shadow-sm"><h3 className="fw-bold mb-1">{events.length}</h3><div className="text-muted">Upcoming Events</div></div></div>
        <div className="col-md-4"><div className="stats-card text-dark bg-white shadow-sm"><h3 className="fw-bold mb-1">{totalRegistrations}</h3><div className="text-muted">Registrations</div></div></div>
        <div className="col-md-4"><div className="stats-card text-dark bg-white shadow-sm"><h3 className="fw-bold mb-1">{totalCapacity}</h3><div className="text-muted">Total Capacity</div></div></div>
      </div>
      <div className="table-responsive bg-white rounded-4 shadow-sm p-2"><table className="table align-middle mb-0"><thead><tr><th>Event</th><th>Date</th><th>Capacity</th><th>Students</th><th className="text-end">Actions</th></tr></thead><tbody>{events.map((event) => <tr key={event._id}><td><strong>{event.title}</strong><div className="small text-muted">{event.category}</div></td><td>{new Date(event.dateTime).toLocaleString()}</td><td>{event.registered} / {event.capacity}</td><td><button className="btn btn-sm btn-outline-primary" onClick={() => onViewRegistrations(event)}><i className="bi bi-people me-1" />View</button></td><td className="text-end"><button className="btn btn-sm btn-outline-secondary me-2" onClick={() => onEdit(event)}><i className="bi bi-pencil" /></button><button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(event)}><i className="bi bi-trash" /></button></td></tr>)}</tbody></table></div>
    </section>
  );
}
export default AdminDashboard;
