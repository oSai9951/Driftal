import React, { useState } from "react";

/**
 * Props:
 *  - value: { type: '1h'|'24h'|'7d'|'30d'|'custom', start?, end? }
 *  - onChange: fn(newValue)
 */
export default function TimeRangeControl({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const btn = (label, type) => (
    <button onClick={() => onChange({ type })} style={{ marginRight: 6 }}>
      {label}
    </button>
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {btn("Last Hour", "1h")}
      {btn("Last 24h", "24h")}
      {btn("Last Week", "7d")}
      {btn("Last Month", "30d")}
      <button onClick={() => setOpen(s => !s)}>Custom</button>
      {open && (
        <div style={{ marginLeft: 8 }}>
          <label>
            Start: <input type="datetime-local" onChange={(e) => onChange({ type: "custom", start: new Date(e.target.value) })} />
          </label>
          <label style={{ marginLeft: 8 }}>
            End: <input type="datetime-local" onChange={(e) => onChange(prev => ({ ...(prev||{}), end: new Date(e.target.value) }))} />
          </label>
        </div>
      )}
    </div>
  );
}
