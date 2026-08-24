import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventCatalog from "./components/EventCatalog";
import LoginModal from "./components/LoginModal";
import RSVPModal from "./components/RSVPModal";
import CreateEventModal from "./components/CreateEventModal";
import AdminDashboard from "./components/AdminDashboard";
import RegistrationsModal from "./components/RegistrationsModal";
import Footer from "./components/Footer";
import { deleteEvent, fetchEvents, login, registerForEvent } from "./services/api";

function App() {
  const [events, setEvents] = useState([]);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Events");
  const [showRSVP, setShowRSVP] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [editEvent, setEditEvent] = useState(null);
  const [registrationEvent, setRegistrationEvent] = useState(null);
  const [rsvpLoading, setRsvpLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const isAdmin = user?.role === "admin";
  const refresh = () => setRefreshKey((x) => x + 1);

  // The student event catalog loads its own events. The admin dashboard is
  // always mounted instead of EventCatalog, so it also needs to load the
  // events list. Without this effect, the admin dashboard stays at 0 even
  // after an event has been successfully created in MongoDB.
  React.useEffect(() => {
    if (!isAdmin) return;

    let cancelled = false;

    const loadAdminEvents = async () => {
      try {
        const data = await fetchEvents();
        if (!cancelled) setEvents(data);
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load admin events:", error);
          alert(error.message || "Unable to load events.");
        }
      }
    };

    loadAdminEvents();

    return () => {
      cancelled = true;
    };
  }, [isAdmin, refreshKey]);

  const handleLogin = async () => {
    try {
      setLoginLoading(true);
      const data = await login(username, password);
      if (data.user.role !== "admin") throw new Error("This login is for administrators only.");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user); setShowLogin(false); setUsername(""); setPassword("");
    } catch (error) { alert(error.message); }
    finally { setLoginLoading(false); }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const handleRSVP = (event) => { setSelectedEvent(event); setShowRSVP(true); };

  const handleConfirmRSVP = async (studentData) => {
    try {
      setRsvpLoading(true);
      await registerForEvent(selectedEvent._id, studentData);
      setShowRSVP(false);
      alert("Registration successful! Your seat has been reserved.");
      refresh();
    } catch (error) { alert(error.message); }
    finally { setRsvpLoading(false); }
  };

  const handleDelete = async (event) => {
    if (!window.confirm(`Delete "${event.title}"? This also deletes its registrations.`)) return;
    try { await deleteEvent(event._id, localStorage.getItem("token")); refresh(); }
    catch (error) { alert(error.message); }
  };

  return (
    <div id="top">
      <Navbar isAdmin={isAdmin} onLogin={() => setShowLogin(true)} onCreateEvent={() => { setEditEvent(null); setShowCreateEvent(true); }} onLogout={handleLogout} />
      {!isAdmin && <Hero search={search} setSearch={setSearch} />}
      {!isAdmin && <EventCatalog events={events} setEvents={setEvents} search={search} activeFilter={activeFilter} setActiveFilter={setActiveFilter} onRSVP={handleRSVP} refreshKey={refreshKey} />}
      {isAdmin && <div id="admin"><AdminDashboard events={events} onAdd={() => { setEditEvent(null); setShowCreateEvent(true); }} onEdit={(event) => { setEditEvent(event); setShowCreateEvent(true); }} onDelete={handleDelete} onViewRegistrations={setRegistrationEvent} /><div className="container mb-5"><button className="btn btn-outline-secondary" onClick={() => { handleLogout(); window.scrollTo(0,0); }}>Return to Student View</button></div></div>}

      <LoginModal showLogin={showLogin} setShowLogin={setShowLogin} username={username} setUsername={setUsername} password={password} setPassword={setPassword} onLogin={handleLogin} loading={loginLoading} />
      <RSVPModal showRSVP={showRSVP} setShowRSVP={setShowRSVP} event={selectedEvent} onConfirm={handleConfirmRSVP} loading={rsvpLoading} />
      <CreateEventModal showCreateEvent={showCreateEvent} setShowCreateEvent={setShowCreateEvent} editEvent={editEvent} onEventSaved={() => { refresh(); setEditEvent(null); }} />
      {registrationEvent && <RegistrationsModal event={registrationEvent} onClose={() => setRegistrationEvent(null)} />}
      <Footer />
    </div>
  );
}

export default App;
