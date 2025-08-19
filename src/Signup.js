import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required.";
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Phone number must be 10 digits.";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email address.";
    if (!form.password) newErrors.password = "Password is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: undefined }); // Clear error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    navigate("/profile", { state: { name: form.name, email: form.email } });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div className="card shadow p-4" style={{ maxWidth: 400, width: "100%" }}>
        <h2 className="mb-4 text-center">Create your PopX account</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name*</label>
            <input type="text" className={`form-control${errors.name ? " is-invalid" : ""}`} name="name" value={form.name} onChange={handleChange} required />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Phone number*</label>
            <input type="tel" className={`form-control${errors.phone ? " is-invalid" : ""}`} name="phone" value={form.phone} onChange={handleChange} required />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Email address*</label>
            <input type="email" className={`form-control${errors.email ? " is-invalid" : ""}`} name="email" value={form.email} onChange={handleChange} required />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Password*</label>
            <input type="password" className={`form-control${errors.password ? " is-invalid" : ""}`} name="password" value={form.password} onChange={handleChange} required />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Company name</label>
            <input type="text" className="form-control" name="company" value={form.company} onChange={handleChange} />
          </div>
          <div className="mb-4">
            <label className="form-label d-block mb-2">Are you an Agency?*</label>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" name="agency" value="yes" checked={form.agency === "yes"} onChange={handleChange} />
              <label className="form-check-label">Yes</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" name="agency" value="no" checked={form.agency === "no"} onChange={handleChange} />
              <label className="form-check-label">No</label>
            </div>
          </div>
          <button
            type="submit"
            className="btn w-100"
            style={{ background: "#6c3fc6", color: "#fff" }}
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;