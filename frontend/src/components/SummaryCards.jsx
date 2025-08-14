import React from "react";

/**
 * Props:
 *  - metrics: { SUCCESS, WARNING, ERROR, CRITICAL }
 */
export default function SummaryCards({ metrics }) {
  const box = (label, value, bg) => (
    <div style={{ flex: 1, padding: 12, marginRight: 8, borderRadius: 6, background: "#fafafa", border: "1px solid #eee" }}>
      <div style={{ fontSize: 12, color: "#666" }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700 }}>{value ?? 0}</div>
    </div>
  );

  if (!metrics) {
    return <div style={{ display: "flex", gap: 8 }}>Loading metrics...</div>;
  }

  return (
    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
      {box("Success", metrics.SUCCESS)}
      {box("Warning", metrics.WARNING)}
      {box("Error", metrics.ERROR)}
      {box("Critical", metrics.CRITICAL)}
    </div>
  );
}
