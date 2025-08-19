import React from "react";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Landing() {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4 text-center" style={{ maxWidth: 350, width: "100%" }}>
        <h2 className="mb-3">Welcome to PopX</h2>
        <p className="mb-4 text-secondary">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <div>
          <Link to="/signup" className="d-block mb-2">
            <button className="btn w-100" style={{ background: "#6c3fc6", color: "#fff" }}>
              Create Account
            </button>
          </Link>
          <Link to="/login" className="d-block">
            <button className="btn w-100" style={{ background: "#a5a5a5", color: "#fff" }}>
              Already Registered? Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Landing;