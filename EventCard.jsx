function EventCard({ event, onRSVP }) {
  const date = new Date(event.dateTime);
  const registered = Number(event.registered || 0);
  const capacity = Number(event.capacity || 0);
  const pct = capacity ? Math.min(100, Math.round((registered / capacity) * 100)) : 0;
  const soldOut = capacity > 0 && registered >= capacity;

  return (
    <div className="col">
      <div className="event-card h-100 d-flex flex-column">
        <div className="card-img-wrapper">
          <img
            src={event.imageUrl || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80"}
            alt={event.title}
          />
          <span className="category-badge">{event.category}</span>
          <div className="date-chip">
            <span>{date.toLocaleString("en-US", { month: "short" }).toUpperCase()}</span>
            <br />
            <strong className="fs-6">{date.getDate()}</strong>
          </div>
        </div>

        <div className="card-body p-4 d-flex flex-column flex-grow-1">
          <div className="d-flex align-items-center gap-2 mb-2 text-muted small flex-wrap">
            <span><i className="bi bi-geo-alt-fill text-danger me-1" />{event.location}</span>
            <span>•</span>
            <span><i className="bi bi-clock-fill text-primary me-1" />{date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>

          <h5 className="fw-bold mb-2">{event.title}</h5>
          <p className="text-muted fs-6 mb-4 flex-grow-1">{event.description}</p>

          <div className="mb-3">
            <div className="d-flex justify-content-between text-muted small fw-semibold mb-1">
              <span>Capacity</span>
              <span className={soldOut ? "text-danger fw-bold" : pct > 85 ? "text-warning fw-bold" : "text-primary fw-bold"}>
                {registered} / {capacity} Seats Filled
              </span>
            </div>
            <div className="progress progress-custom">
              <div className={`progress-bar ${pct > 85 ? "bg-gradient-warning" : "bg-gradient-indigo"}`} style={{ width: `${pct}%` }} />
            </div>
          </div>

          <button
            disabled={soldOut}
            onClick={() => onRSVP(event)}
            className={`btn w-100 py-2 ${soldOut ? "btn-secondary" : "btn-gradient-primary"}`}
          >
            <i className={`bi ${soldOut ? "bi-x-circle" : "bi-ticket-perforated"} me-1`} />
            {soldOut ? "Event Sold Out" : "RSVP Reserve Seat"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;
