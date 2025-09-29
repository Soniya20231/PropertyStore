import React, { useState } from "react";
//import API from "../api";
import axios from 'axios';

export default function CreateStore() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [files, setFiles] = useState(null);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFiles = (e) => setFiles(e.target.files);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setIsError(false);
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("address", address);
      fd.append("email", email);
      if (files) {
        for (let i = 0; i < files.length; i++) fd.append("photos", files[i]);
      }
      await axios.post("http://localhost:5000/api/stores", fd, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      setMsg("✅ Store created successfully!");
      setName("");
      setAddress("");
      setEmail("");
      setFiles(null);
    } catch (err) {
      console.error("Create store error:", err);
      setMsg(err.response?.data?.message || "Error creating store");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="mb-4 text-center">Create Store</h3>

              {msg && (
                <div
                  className={`alert ${isError ? "alert-danger" : "alert-success"}`}
                >
                  {msg}
                </div>
              )}

              <form onSubmit={submit}>
                <div className="mb-3">
                  <label className="form-label">Store Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter store name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Store Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter store email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Store Address</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter store address"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Store Photos</label>
                  <input
                    className="form-control"
                    type="file"
                    onChange={handleFiles}
                    multiple
                    accept="image/*"
                  />
                </div>

                <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                  {loading ? "Creating..." : "Create Store"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
