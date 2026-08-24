import React from "react";

function Navbar({ isAdmin, onLogin, onCreateEvent, onLogout }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2 fs-4" href="#top"><i className="bi bi-rocket-takeoff-fill text-primary fs-3" /><span className="brand-gradient-text">CampusPulse</span></a>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain"><span className="navbar-toggler-icon" /></button>
        <div className="collapse navbar-collapse" id="navbarMain">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 fw-semibold"><li className="nav-item"><a className="nav-link active text-white" href="#events">Explore Events</a></li>{isAdmin && <li className="nav-item"><a className="nav-link text-light-50" href="#admin">Admin Dashboard</a></li>}</ul>
          <div className="d-flex align-items-center gap-3">{!isAdmin ? <button className="btn btn-outline-light rounded-pill px-4 fw-semibold" onClick={onLogin}><i className="bi bi-box-arrow-in-right me-1" />Admin Sign In</button> : <><button className="btn btn-gradient-primary px-4 py-2 rounded-pill" onClick={onCreateEvent}><i className="bi bi-plus-circle me-1" />Host Event</button><button className="btn btn-outline-light rounded-pill px-4 fw-semibold" onClick={onLogout}><i className="bi bi-box-arrow-right me-1" />Logout</button></>}</div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
