import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  const navStyle = { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 };
  const linkStyle = (active) => ({ marginRight: 12, textDecoration: "none", color: active ? "#0b5cff" : "#333" });

  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: 700 }}>Driftal Monitor</div>
      <div>
        <Link style={linkStyle(loc.pathname === "/")} to="/">Dashboard</Link>
        <Link style={linkStyle(loc.pathname === "/logs")} to="/logs">Live Logs</Link>
      </div>
    </nav>
  );
}
