import React, { useState, useEffect } from "react";
import { fetchLastTelemetry } from "../services/api";

function StatusPanel({ token }) {
  const [carState, setCarState] = useState("Unknown");
  const [driverState, setDriverState] = useState("Unknown");
  const [speed, setSpeed] = useState(0);
  const [connection, setConnection] = useState("Checking...");
  const [errorMsg, setErrorMsg] = useState("");

  // Load latest status from telemetry — only newest event
  useEffect(() => {
    let intervalId;

    const loadStatus = async () => {
      try {
        setErrorMsg("");
        const data = await fetchLastTelemetry(token);
        if (data && data.length > 0) {
          const latest = data[0];

          // Update UI from latest record
          setSpeed(latest.speedKmph);
          setCarState(latest.status);

          // Driver State — based on blink
          if (latest.blinkEvent?.toLowerCase().includes("drowsy")) {
            setDriverState("Drowsy");
          } else {
            setDriverState("Awake");
          }

          setConnection("Online");
        } else {
          setConnection("No Data");
        }
      } catch (err) {
        setErrorMsg("Failed to fetch status");
        setConnection("Offline");
      }
    };

    loadStatus(); // first call
    intervalId = setInterval(loadStatus, 3000); // refresh every 3 sec

    return () => clearInterval(intervalId);
  }, [token]);

  return (
    <div className="card">
      <h2>Live Status Panel</h2>

      {errorMsg && <p style={{ color: "#f87171" }}>{errorMsg}</p>}

      <div className="status-item">
        <span>Driver State:</span>
        <strong style={{ color: driverState === "Drowsy" ? "#f87171" : "#4ade80" }}>
          {driverState}
        </strong>
      </div>

      <div className="status-item">
        <span>Car State:</span>
        <strong>{carState}</strong>
      </div>

      <div className="status-item">
        <span>Speed:</span>
        <strong>{speed} km/h</strong>
      </div>

      <div className="status-item">
        <span>Connection:</span>
        <strong style={{ color: connection === "Online" ? "#4ade80" : "#f87171" }}>
          {connection}
        </strong>
      </div>
    </div>
  );
}

export default StatusPanel;
