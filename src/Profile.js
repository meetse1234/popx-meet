import React from "react";
import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const { name, email } = location.state || {};

  return (
    <div className="container mt-5" style={{ maxWidth: 450 }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4 text-center">Account Settings</h3>
          <div className="d-flex align-items-center mb-3">
            <div
              className="rounded-circle bg-secondary d-flex justify-content-center align-items-center"
              style={{ width: 64, height: 64, marginRight: 20 }}
            >
              <span className="text-white fs-3">{name ? name[0] : "U"}</span>
            </div>
            <div>
              <div className="fw-bold">{name || "User Name"}</div>
              <div className="text-muted small">{email || "user@mail.com"}</div>
            </div>
          </div>
          <p className="mb-0 text-secondary">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;