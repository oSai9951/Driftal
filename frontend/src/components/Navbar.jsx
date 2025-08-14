import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const loc = useLocation();

  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>Driftal Monitor</div>
      <div className={styles.navLinks}>
        <Link
          className={`${styles.navLink} ${loc.pathname === "/" ? styles.navLinkActive : ""}`}
          to="/"
        >
          Dashboard
        </Link>
        <Link
          className={`${styles.navLink} ${loc.pathname === "/logs" ? styles.navLinkActive : ""}`}
          to="/logs"
        >
          Live Logs
        </Link>
      </div>
    </nav>
  );
}
