import React, { useState } from "react";
import { formatDateISOToLocal } from "../utils/formatDate";

/**
 * Props:
 *  - rows: array of log objects from backend
 *  - onLoadMore: function
 *  - onApplyFilters: function(filters)
 */
function tagColor(status) {
  if (!status) return "#999";
  if (status === "SUCCESS") return "#0f9d58";
  if (status === "WARNING") return "#f6c343";
  if (status === "ERROR") return "#e14b4b";
  if (status === "CRITICAL") return "#9b1c1c";
  return "#666";
}

export default function LogsTable({ rows = [], onLoadMore, onApplyFilters }) {
  const [local, setLocal] = useState({ interfaceName: "", integrationKey: "", status: "" });

  function apply() {
    const filters = {};
    if (local.interfaceName) filters.interfaceName = local.interfaceName;
    if (local.integrationKey) filters.integrationKey = local.integrationKey;
    if (local.status) filters.status = local.status;
    onApplyFilters(filters);
  }

  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ marginBottom: 8, display: "flex", gap: 8 }}>
        <input placeholder="Interface Name" value={local.interfaceName} onChange={e => setLocal(prev=>({...prev, interfaceName: e.target.value}))} />
        <input placeholder="Integration Key" value={local.integrationKey} onChange={e => setLocal(prev=>({...prev, integrationKey: e.target.value}))} />
        <select value={local.status} onChange={e => setLocal(prev=>({...prev, status: e.target.value}))}>
          <option value="">All Status</option>
          <option value="SUCCESS">SUCCESS</option>
          <option value="WARNING">WARNING</option>
          <option value="ERROR">ERROR</option>
          <option value="CRITICAL">CRITICAL</option>
        </select>
        <button onClick={apply}>Apply</button>
      </div>

      <div style={{ overflowX: "auto", border: "1px solid #eee", borderRadius: 6 }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#fafafa" }}>
              <th style={{ padding: 8 }}>Time</th>
              <th style={{ padding: 8 }}>Interface</th>
              <th style={{ padding: 8 }}>Integration Key</th>
              <th style={{ padding: 8 }}>Status</th>
              <th style={{ padding: 8 }}>Message</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={5} style={{ padding: 12 }}>No logs</td></tr>
            )}
            {rows.map(r => (
              <tr key={r._id || `${r.interfaceName}-${r.timestamp}`} style={{ borderTop: "1px solid #f0f0f0" }}>
                <td style={{ padding: 8 }}>{formatDateISOToLocal(r.timestamp)}</td>
                <td style={{ padding: 8 }}>{r.interfaceName}</td>
                <td style={{ padding: 8 }}>{r.integrationKey}</td>
                <td style={{ padding: 8 }}>
                  <span style={{ padding: "4px 8px", borderRadius: 999, background: tagColor(r.status), color: "#fff", fontWeight: 700, fontSize: 12 }}>
                    {r.status}
                  </span>
                </td>
                <td style={{ padding: 8 }}>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={onLoadMore}>Load more</button>
      </div>
    </div>
  );
}
