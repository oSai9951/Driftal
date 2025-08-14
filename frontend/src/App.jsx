import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs";
import Navbar from "./components/Navbar";

export default function App() {
  const containerStyle = { maxWidth: 1200, margin: "20px auto", padding: 8, fontFamily: "Inter, system-ui, sans-serif" };
  return (
    <div style={containerStyle}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/logs" element={<Logs />} />
        <Route path="*" element={<div><h2>Not Found</h2><Link to="/">Go home</Link></div>} />
      </Routes>
    </div>
  );
}
