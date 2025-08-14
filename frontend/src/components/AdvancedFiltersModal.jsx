import React, { useState } from "react";

/**
 * Very small modal-like component that returns selected filters via onApply(filters)
 * Usage: show/hide it in parent; it does not render an overlay by itself (keeps simple)
 */
export default function AdvancedFiltersModal({ initial = {}, onClose, onApply }) {
  const [interfaceName, setInterfaceName] = useState(initial.interfaceName || "");
  const [integrationKey, setIntegrationKey] = useState(initial.integrationKey || "");
  const [status, setStatus] = useState(initial.status || "");

  function apply() {
    const f = {};
    if (interfaceName) f.interfaceName = interfaceName;
    if (integrationKey) f.integrationKey = integrationKey;
    if (status) f.status = status;
    onApply(f);
  }

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 6, background: "#fff", width: 480 }}>
      <h3>Advanced Filters</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label>Interface Name<input value={interfaceName} onChange={e=>setInterfaceName(e.target.value)} /></label>
        <label>Integration Key<input value={integrationKey} onChange={e=>setIntegrationKey(e.target.value)} /></label>
        <label>Status
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">Any</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="WARNING">WARNING</option>
            <option value="ERROR">ERROR</option>
            <option value="CRITICAL">CRITICAL</option>
          </select>
        </label>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={apply}>Apply</button>
        </div>
      </div>
    </div>
  );
}
