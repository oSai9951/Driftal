import React, { useState } from "react";
import styles from "./TimeRangeControl.module.css";

/**
 * Props:
 *  - value: { type: '1h'|'24h'|'7d'|'30d'|'custom', start?, end? }
 *  - onChange: fn(newValue)
 */
export default function TimeRangeControl({ value, onChange }) {
  const [open, setOpen] = useState(false);

  const btn = (label, type) => (
    <button
      onClick={() => onChange({ type })}
      className={`${styles.button} ${value.type === type ? styles.buttonActive : ""}`}
    >
      {label}
    </button>
  );

  return (
    <div className={styles.container}>
      {btn("Last Hour", "1h")}
      {btn("Last 24h", "24h")}
      {btn("Last Week", "7d")}
      {btn("Last Month", "30d")}
      <button
        onClick={() => setOpen((s) => !s)}
        className={`${styles.button} ${value.type === "custom" ? styles.buttonActive : ""}`}
      >
        Custom
      </button>
      {open && (
  <div className={styles.customInputs}>
    <label>
      Start:
      <input
        type="datetime-local"
        onChange={(e) =>
          onChange({ type: "custom", start: new Date(e.target.value) })
        }
      />
    </label>
    <label>
      End:
      <input
        type="datetime-local"
        onChange={(e) =>
          onChange((prev) => ({ ...(prev || {}), end: new Date(e.target.value) }))
        }
      />
    </label>
  </div>
)}

    </div>
  );
}
