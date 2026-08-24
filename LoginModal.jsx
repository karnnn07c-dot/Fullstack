import React from "react";

function LoginModal({ showLogin, setShowLogin, username, setUsername, password, setPassword, onLogin, loading }) {
  if (!showLogin) return null;

  return (
    <div className="custom-modal-overlay" onClick={() => setShowLogin(false)}>
      <div className="modal-dialog modal-dialog-centered modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content modal-content-custom shadow-lg">
          <div className="modal-header-gradient">
            <h5 className="modal-title fw-bold text-white"><i className="bi bi-shield-lock me-2" />Admin Sign In</h5>
            <button type="button" className="btn-close btn-close-white" onClick={() => setShowLogin(false)} />
          </div>
          <div className="modal-body p-4">
            <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Admin Email</label>
                <input type="email" className="form-control" placeholder="admin@campuspulse.local" value={username} onChange={(e) => setUsername(e.target.value)} required autoFocus />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-gradient-primary w-100 py-2" disabled={loading}>
                <i className="bi bi-box-arrow-in-right me-1" />{loading ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginModal;
