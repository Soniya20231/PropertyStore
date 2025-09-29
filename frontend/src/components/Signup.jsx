import React, { useState } from "react";
//import API from "../api";
import axios from 'axios';

export default function Signup({ onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });
  const [err, setErr] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", form, { withCredentials: true });
      onAuth(res.data.user);
    } catch (error) {
      setErr(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="mb-4 text-center">Sign Up</h2>
              {err && <div className="alert alert-danger">{err}</div>}
              <form onSubmit={submit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    className="form-control"
                    name="name"
                    placeholder="20-60 characters"
                    value={form.name}
                    onChange={handle}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handle}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <textarea
                    className="form-control"
                    name="address"
                    rows={2}
                    value={form.address}
                    onChange={handle}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    placeholder="8-16 chars, uppercase & special char"
                    value={form.password}
                    onChange={handle}
                    required
                  />
                </div>
                <button className="btn btn-primary w-100" type="submit">
                  Sign Up
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
  
}

