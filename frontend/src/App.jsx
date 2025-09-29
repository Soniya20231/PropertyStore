import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
//import API from "./api";
import NavbarComp from "./components/Navbar";
import Signup from "./components/Signup";
import Login from "./components/Login";
import CreateStore from "./components/CreateStore";
import StoreList from "./components/StoreList";
import axios from 'axios';

export default function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchMe = async () => {
    try {
      const res = await axios.get("/auth/me");
      setUser(res.data.user);
    } catch (err) {
      console.error("Failed to fetch current user");
    }
  };

  useEffect(() => {
    fetchMe();
  }, []);

  const handleLogout = async () => {
    await axios.post("/auth/logout");
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <NavbarComp user={user} onLogout={handleLogout} />
      {/* <div className="container mt-4"> */}
        <Routes>
        <Route path="/signup" element={<Signup onAuth={setUser}  />} />
          <Route path="/" element={<StoreList />} />
          <Route path="/login" element={<Login onAuth={setUser} />} />
          <Route
            path="/create-store"
            element={user ? <CreateStore /> : <Navigate to="/login" />}
          />
        </Routes>
      {/* </div> */}
    </>
  );
}

