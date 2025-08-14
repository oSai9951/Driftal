import React, { useEffect, useRef, useState } from "react";
import { api } from "../api";
import LogsTable from "../components/LogsTable";
import TimeRangeControl from "../components/TimeRangeControl";
import AdvancedFiltersModal from "../components/AdvancedFiltersModal";

/**
 * Logs page:
 * - server-side cursor pagination
 * - range controls
 * - simple advanced filters modal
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
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Live Interface Logs</h1>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <TimeRangeControl value={range} onChange={setRange} />
          <button onClick={() => setShowAdvanced(true)}>Advanced Filters</button>
        </div>
      </div>

      <LogsTable
        rows={rows}
        onLoadMore={() => load(false)}
        onApplyFilters={(f) => { setFilters(f); setNextCursor(null); }}
      />

      {showAdvanced && (
        <div style={{ marginTop: 12 }}>
          <AdvancedFiltersModal
            initial={filters}
            onClose={() => setShowAdvanced(false)}
            onApply={(f) => { setFilters(f); setShowAdvanced(false); }}
          />
        </div>
      )}

      {loading && <div style={{ marginTop: 12 }}>Loading...</div>}
    </div>
  );
}
