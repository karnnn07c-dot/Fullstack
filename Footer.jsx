import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-5">
      <div className="container">

        <div className="row g-4 mb-4">

          {/* Brand Section */}
          <div className="col-lg-4">

            <a
              className="navbar-brand d-flex align-items-center gap-2 fs-4 mb-2"
              href="/"
            >
              <i className="bi bi-rocket-takeoff-fill text-primary"></i>

              <span className="brand-gradient-text">
                CampusPulse
              </span>
            </a>

            <p className="text-muted small">
              Empowering students and campus organizers with
              real-time event booking and seat management.
            </p>

          </div>

          {/* Quick Links */}
          <div className="col-6 col-lg-2 ms-auto">

            <h6 className="fw-bold mb-3">
              Quick Links
            </h6>

            <ul className="list-unstyled text-muted small d-flex flex-column gap-2">

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  All Events
                </a>
              </li>

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  Webinars
                </a>
              </li>

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  Hackathons
                </a>
              </li>

            </ul>

          </div>

          {/* Support */}
          <div className="col-6 col-lg-2">

            <h6 className="fw-bold mb-3">
              Support
            </h6>

            <ul className="list-unstyled text-muted small d-flex flex-column gap-2">

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  Help Desk
                </a>
              </li>

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="/"
                  className="text-decoration-none text-muted"
                >
                  Terms of Service
                </a>
              </li>

            </ul>

          </div>

        </div>

        <hr className="border-secondary opacity-25" />

        {/* Bottom Footer */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center text-muted small">

          <p className="mb-0">
            © 2026 CampusPulse Event Portal.
            All rights reserved.
          </p>

          <div className="d-flex gap-3 fs-5 mt-2 mt-sm-0">

            <i className="bi bi-github"></i>

            <i className="bi bi-twitter-x"></i>

            <i className="bi bi-linkedin"></i>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;