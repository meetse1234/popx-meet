import React from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4" style={{ maxWidth: 350, width: "100%" }}>
        <h2 className="mb-4 text-center">Signin to your PopX account</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" required />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" required />
          </div>
          <button
            type="submit"
            className="btn w-100"
            style={{ background: "#a5a5a5", color: "#fff" }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
export default Login;