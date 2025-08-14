import React from "react";
import styles from "./SummaryCards.module.css";

/**
 * Props:
 *  - metrics: { SUCCESS, WARNING, ERROR, CRITICAL }
 */
export default function SummaryCards({ metrics }) {
  const statuses = ["SUCCESS", "WARNING", "ERROR", "CRITICAL"];

  if (!metrics) {
    return <div>Loading metrics...</div>;
  }

  return (
    <div className={styles.container}>
      {statuses.map((status) => (
        <div key={status} className={styles.card}>
          <div className={styles.cardLabel}>
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </div>
          <div className={styles.cardValue}>{metrics[status] ?? 0}</div>
        </div>
      ))}
    </div>
  );
}
