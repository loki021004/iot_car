import React, { useEffect, useState } from "react";
import { fetchLastTelemetry } from "../services/api";

function TelemetryPanel({ token }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch every 5 seconds
  useEffect(() => {
    let intervalId;

    const loadTelemetry = async () => {
      try {
        setErrorMsg("");
        const data = await fetchLastTelemetry(token);
        // Expecting array with latest first from backend
        setEvents(data || []);
      } catch (err) {
        console.error(err);
        setErrorMsg("Failed to load telemetry data");
      } finally {
        setLoading(false);
      }
    };

    loadTelemetry(); // first time
    intervalId = setInterval(loadTelemetry, 5000); // refresh every 5 seconds

    return () => clearInterval(intervalId);
  }, [token]);

  const latest = events.length > 0 ? events[0] : null;

  return (
    <div className="card" style={{ marginTop: "12px" }}>
      <h2>Real-Time Car Details (Per User)</h2>

      {loading && <p>Loading...</p>}
      {errorMsg && <p className="error-text">{errorMsg}</p>}

      {/* Latest record */}
      {latest && (
        <div className="latest-box">
          <p><strong>Last Update:</strong> {new Date(latest.timestamp).toLocaleString()}</p>
          <p><strong>Blink Info:</strong> {latest.blinkEvent} (count: {latest.blinkCount})</p>
          <p><strong>Car Speed:</strong> {latest.speedKmph} km/h</p>
          <p><strong>Status:</strong> {latest.status}</p>
          {latest.note && <p><strong>Note:</strong> {latest.note}</p>}
        </div>
      )}

      {/* Table of last 10 */}
      <h3 style={{ marginTop: "12px" }}>Last 10 Events (User-wise)</h3>
      {events.length === 0 && !loading && <p>No data yet.</p>}

      {events.length > 0 && (
        <table className="logs-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Blink</th>
              <th>Speed (km/h)</th>
              <th>Status</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {events.map((item) => (
              <tr key={item._id}>
                <td>{new Date(item.timestamp).toLocaleTimeString()}</td>
                <td>{item.blinkEvent}</td>
                <td>{item.speedKmph}</td>
                <td>{item.status}</td>
                <td>{item.note || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TelemetryPanel;
