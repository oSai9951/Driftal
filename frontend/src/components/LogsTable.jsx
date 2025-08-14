import React, { useState } from "react";
import { formatDateISOToLocal } from "../utils/formatDate";
import styles from "./LogsTable.module.css";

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
    <div className={styles.container}>
      <div className={styles.filters}>
        <input
          placeholder="Interface Name"
          value={local.interfaceName}
          onChange={e => setLocal(prev => ({ ...prev, interfaceName: e.target.value }))}
        />
        <input
          placeholder="Integration Key"
          value={local.integrationKey}
          onChange={e => setLocal(prev => ({ ...prev, integrationKey: e.target.value }))}
        />
        <select
          value={local.status}
          onChange={e => setLocal(prev => ({ ...prev, status: e.target.value }))}
        >
          <option value="">All Status</option>
          <option value="SUCCESS">SUCCESS</option>
          <option value="WARNING">WARNING</option>
          <option value="ERROR">ERROR</option>
          <option value="CRITICAL">CRITICAL</option>
        </select>
        <button className={styles.applyBtn} onClick={apply}>Apply</button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Time</th>
              <th>Interface</th>
              <th>Integration Key</th>
              <th>Status</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className={styles.noLogs}>No logs</td>
              </tr>
            )}
            {rows.map(r => (
              <tr key={r._id || `${r.interfaceName}-${r.timestamp}`}>
                <td>{formatDateISOToLocal(r.timestamp)}</td>
                <td>{r.interfaceName}</td>
                <td>{r.integrationKey}</td>
                <td>
                  <span
                    className={styles.statusTag}
                    style={{ background: tagColor(r.status) }}
                  >
                    {r.status}
                  </span>
                </td>
                <td>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.loadMore}>
        <button onClick={onLoadMore}>Load more</button>
      </div>
    </div>
  );
}
