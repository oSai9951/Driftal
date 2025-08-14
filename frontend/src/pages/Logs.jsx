import React, { useEffect, useRef, useState } from "react";
import { api } from "../api";
import LogsTable from "../components/LogsTable";
import TimeRangeControl from "../components/TimeRangeControl";
import styles from "./Logs.module.css";

/**
 * Logs page:
 * - server-side cursor pagination
 * - range controls
 * - advanced filters modal
 */
export default function Logs() {
  const [range, setRange] = useState({ type: "24h" });
  const [rows, setRows] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const loadingRef = useRef(false);

  async function load(reset = false) {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);

    try {
      const now = new Date();
      let start;
      if (range.type === "1h") start = new Date(now - 1000 * 60 * 60);
      else if (range.type === "24h") start = new Date(now - 1000 * 60 * 60 * 24);
      else if (range.type === "7d") start = new Date(now - 1000 * 60 * 60 * 24 * 7);
      else if (range.type === "30d") start = new Date(now - 1000 * 60 * 60 * 24 * 30);
      else start = range.start || new Date(now - 1000 * 60 * 60 * 24);

      const params = { start: start.toISOString(), end: now.toISOString(), limit: 50, ...filters };
      if (!reset && nextCursor) params.cursor = nextCursor;

      const resp = await api.get("/logs", { params });
      if (reset) setRows(resp.data.data || []);
      else setRows(prev => [...prev, ...(resp.data.data || [])]);

      setNextCursor(resp.data.nextCursor || null);
    } catch (err) {
      console.error("Failed to load logs", err);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  useEffect(() => { load(true); }, [range, filters]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Live Interface Logs</h1>
        <div className={styles.controls}>
          <TimeRangeControl value={range} onChange={setRange} />
          <button
            className={styles.advancedBtn}
            onClick={() => setShowAdvanced(true)}
          >
            Advanced Filters
          </button>
        </div>
      </div>

      {showAdvanced && (
        <div className={styles.modalContainer}>
          <div className={styles.modalHeader}>Advanced Filters</div>
          <div className={styles.modalContent}>
            <label>
              Interface Name
              <input
                value={filters.interfaceName || ""}
                onChange={(e) =>
                  setFilters(prev => ({ ...prev, interfaceName: e.target.value }))
                }
              />
            </label>
            <label>
              Integration Key
              <input
                value={filters.integrationKey || ""}
                onChange={(e) =>
                  setFilters(prev => ({ ...prev, integrationKey: e.target.value }))
                }
              />
            </label>
            <label>
              Status
              <select
                value={filters.status || ""}
                onChange={(e) =>
                  setFilters(prev => ({ ...prev, status: e.target.value }))
                }
              >
                <option value="">Any</option>
                <option value="SUCCESS">SUCCESS</option>
                <option value="WARNING">WARNING</option>
                <option value="ERROR">ERROR</option>
                <option value="CRITICAL">CRITICAL</option>
              </select>
            </label>
            <div className={styles.modalActions}>
              <button onClick={() => setShowAdvanced(false)}>Cancel</button>
              <button
                onClick={() => {
                  setShowAdvanced(false);
                  load(true);
                }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      <LogsTable
        rows={rows}
        onLoadMore={() => load(false)}
        onApplyFilters={(f) => { setFilters(f); setNextCursor(null); }}
      />

      {loading && <div className={styles.loading}>Loading...</div>}
    </div>
  );
}
