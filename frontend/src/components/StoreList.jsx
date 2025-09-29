import React, { useEffect, useState } from "react";
import RateStore from "./RateStore";
import axios from "axios";

export default function StoreList() {
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchStores = async () => {
    try {
      setLoading(true);
     
      const res = await axios.get(`http://localhost:5000/api/stores?q=${encodeURIComponent(q)}`);
      setStores(res.data.stores || []);
    } catch (err) {
      console.error("Failed to fetch stores", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [q]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Stores</h2>

      {/* Search Bar */}
      <div className="mb-4">
        <input
          className="form-control"
          placeholder="Search by store name..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {/* Loading state */}
      {loading && <div className="text-center">Loading stores...</div>}

      {/* Store Grid */}
      <div className="row">
        {stores.length === 0 && !loading && (
          <div className="text-center text-muted">No stores found.</div>
        )}
        {stores.map((s) => (
          <div className="col-md-4 mb-4" key={s._id}>
            <div className="card h-100 shadow-sm">
              {s.image && (
                <img
                  src={`http://localhost:5000${s.image}`}
                  className="card-img-top"
                  alt={s.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              )}
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{s.name}</h5>
                <p className="card-text text-muted">{s.address}</p>
                {/* <p className="card-text">
                  ⭐ <strong>{s.averageRating?.toFixed(1) || 0}</strong>
                </p> */}

                {/* Rating Component */}
                <RateStore storeId={s._id} onRated={fetchStores} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


