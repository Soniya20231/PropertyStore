import React, { useState } from "react";
//import API from "../api";
import axios from 'axios';

export default function RateStore({ storeId, onRated }) {
  const [rating, setRating] = useState(5);
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setIsError(false);

    try {
      await axios.post("http://localhost:5000/api/ratings", { storeId, rating });
      setMsg(" Rating saved!");
      onRated && onRated(); // refresh store list after rating
    } catch (err) {
      console.error("Rating error:", err);
      setMsg(err.response?.data?.message || "Error submitting rating");
      setIsError(true);
    } finally {
      setLoading(false);
      setTimeout(() => setMsg(""), 2500);
    }
  };

  return (
    <form onSubmit={submit} className="d-flex align-items-center mt-2">
      <select
        className="form-select form-select-sm me-2"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        style={{ width: "100px" }}
      >
        <option value={1}>⭐ 1</option>
        <option value={2}>⭐ 2</option>
        <option value={3}>⭐ 3</option>
        <option value={4}>⭐ 4</option>
        <option value={5}>⭐ 5</option>
      </select>
      <button
        type="submit"
        className="btn btn-sm btn-outline-primary"
        disabled={loading}
      >
        {loading ? "Saving..." : "Rate"}
      </button>

      {msg && (
        <div
          className={`ms-2 small ${isError ? "text-danger" : "text-success"}`}
          style={{ whiteSpace: "nowrap" }}
        >
          {msg}
        </div>
      )}
    </form>
  );
}

