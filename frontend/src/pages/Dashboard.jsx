import React, { useEffect, useState } from "react";
import { api } from "../api";
import SummaryCards from "../components/SummaryCards";
import TimeRangeControl from "../components/TimeRangeControl";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export default function Dashboard() {
  const [range, setRange] = useState({ type: "24h" });
  const [metrics, setMetrics] = useState(null);
  const [timeseries, setTimeseries] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setError(null);
        const now = new Date();
        let start;
        if (range.type === "1h") start = new Date(now - 1000 * 60 * 60);
        else if (range.type === "24h") start = new Date(now - 1000 * 60 * 60 * 24);
        else if (range.type === "7d") start = new Date(now - 1000 * 60 * 60 * 24 * 7);
        else if (range.type === "30d") start = new Date(now - 1000 * 60 * 60 * 24 * 30);
        else start = range.start || new Date(now - 1000 * 60 * 60 * 24);

        const params = { start: start.toISOString(), end: now.toISOString() };
        const resp = await api.get("/logs/metrics", { params });
        setMetrics(resp.data.totals);

        // transform backend timeseries into chart-friendly format
// transform backend timeseries into chart-friendly format
const grouped = {};
if (resp.data.timeseries) {
  resp.data.timeseries.forEach(row => {
    const day = row._id.day;
    if (!grouped[day]) grouped[day] = { date: day, SUCCESS: 0, WARNING: 0, ERROR: 0, CRITICAL: 0 };
    grouped[day][row._id.status] = row.count;
  });
}
setTimeseries(Object.values(grouped));

      } catch (err) {
        console.error(err);
        setError("Failed to load metrics");
      }
    }
    load();
  }, [range]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Interface Monitoring</h1>
        <TimeRangeControl value={range} onChange={setRange} />
      </div>

      {error && <div style={{ color: "red" }}>{error}</div>}

      <SummaryCards metrics={metrics} />

      <div style={{ marginTop: 20 }}>
        <h2>Execution Trends</h2>
        <LineChart width={700} height={300} data={timeseries}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="SUCCESS" stroke="#28a745" />
          <Line type="monotone" dataKey="WARNING" stroke="#ffc107" />
          <Line type="monotone" dataKey="ERROR" stroke="#dc3545" />
          <Line type="monotone" dataKey="CRITICAL" stroke="#6f42c1" />
        </LineChart>
      </div>

      <div style={{ marginTop: 20 }}>
        <h2>Recent Activity (preview)</h2>
        <p>Go to Live Logs for full browsing and filtering.</p>
      </div>
    </div>
  );
}
