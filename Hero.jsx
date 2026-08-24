import React from "react";

function Hero({ search, setSearch }) {
  return (
    <header className="hero-section text-white">
      <div
        className="container position-relative"
        style={{ zIndex: 2 }}
      >
        <div className="row align-items-center gy-5">

          {/* Hero Content */}
          <div className="col-lg-7">

            <div className="hero-badge mb-3">
              <i className="bi bi-lightning-charge-fill text-warning"></i>
              Campus Event & Webinar Portal
            </div>

            <h1 className="display-4 fw-extrabold mb-3 text-white leading-tight">
              Discover, Connect &{" "}
              <span className="brand-gradient-text">
                RSVP in Real-Time
              </span>
            </h1>

            <p
              className="lead text-light-50 mb-4 pe-lg-5 fs-6"
              style={{ color: "#cbd5e1" }}
            >
              Never miss out on high-impact tech workshops,
              hackathons, and guest webinars across university
              departments. Guarantee your seat today!
            </p>

            {/* Search Box */}
            <div className="bg-white p-2 rounded-4 shadow-lg d-flex flex-column flex-sm-row gap-2 max-w-lg">

              <div className="input-group border-0">

                <span className="input-group-text bg-transparent border-0 text-muted ps-3">
                  <i className="bi bi-search fs-5"></i>
                </span>

                <input
                  type="text"
                  className="form-control border-0 shadow-none text-dark"
                  placeholder="Search events, workshops, keywords..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

              <button className="btn btn-gradient-primary px-4 py-2 rounded-3 text-nowrap">
                Find Events
              </button>

            </div>
          </div>

          {/* Statistics */}
          <div className="col-lg-5">

            <div className="row g-3">

              {/* Active Workshops */}
              <div className="col-6">
                <div className="stats-card">

                  <h2 className="fw-bold text-warning mb-1">
                    45+
                  </h2>

                  <p className="mb-0 text-light-50 small">
                    Active Workshops
                  </p>

                </div>
              </div>

              {/* Students Enrolled */}
              <div className="col-6">
                <div className="stats-card">

                  <h2 className="fw-bold text-info mb-1">
                    1,200+
                  </h2>

                  <p className="mb-0 text-light-50 small">
                    Students Enrolled
                  </p>

                </div>
              </div>

              {/* Seat Guarantee */}
              <div className="col-12">

                <div className="stats-card d-flex align-items-center gap-3">

                  <div className="bg-primary bg-opacity-20 p-3 rounded-circle text-primary">
                    <i className="bi bi-shield-check fs-3"></i>
                  </div>

                  <div>

                    <h6 className="fw-bold mb-0 text-white">
                      Instant Seat Guarantee
                    </h6>

                    <small className="text-light-50">
                      Automated registration tracking & validation.
                    </small>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </header>
  );
}

export default Hero;