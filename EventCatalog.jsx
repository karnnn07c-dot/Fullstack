import React, { useEffect, useMemo, useState } from "react";
import EventCard from "./EventCard";
import { fetchEvents } from "../services/api";

function EventCatalog({ events, setEvents, search, activeFilter, setActiveFilter, onRSVP, refreshKey }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError("");
      setEvents(await fetchEvents());
    } catch (err) {
      console.error(err);
      setError(err.message || "Unable to load events from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEvents(); }, [refreshKey]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events
      .filter((event) => activeFilter === "All Events" || event.category === activeFilter)
      .filter((event) => `${event.title} ${event.description} ${event.category} ${event.location}`.toLowerCase().includes(q));
  }, [events, search, activeFilter]);

  const filters = ["All Events", "Technical", "Hackathon", "Webinar", "Cultural"];

  return (
    <main id="events" className="container my-5">
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3">
        <div>
          <h3 className="fw-bold mb-1">Upcoming Campus Events</h3>
          <p className="text-muted small mb-0">Browse and reserve your spot before seats run out.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button key={filter} className={`btn filter-pill ${activeFilter === filter ? "active" : ""}`} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="text-center py-5"><div className="spinner-border" role="status" /><p className="text-muted mt-3">Loading events...</p></div>}
      {!loading && error && <div className="alert alert-danger text-center">{error}</div>}

      {!loading && !error && (
        filteredEvents.length ? (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {filteredEvents.map((event) => <EventCard key={event._id} event={event} onRSVP={onRSVP} />)}
          </div>
        ) : (
          <div className="text-center py-5 text-muted"><i className="bi bi-search fs-1" /><h5 className="fw-bold mt-3">No Events Found</h5><p>Try another search or category.</p></div>
        )
      )}
    </main>
  );
}

export default EventCatalog;
