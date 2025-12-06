// src/pages/Dashboard.js
import React from "react";
import Navbar from "../components/Navbar";
import StatusPanel from "../components/StatusPanel";
import ControlPanel from "../components/ControlPanel";
import TelemetryPanel from "../components/TelemetryPanel";

function Dashboard({ token, onLogout }) {
  return (
    <div className="app-container">
      <Navbar onLogout={onLogout} />
      <main className="main-column-layout">
        {/* 1. Status */}
        <StatusPanel token={token} />

        {/* 2. Remote Access + Controls */}
        <ControlPanel token={token} />

        {/* 3. Real-time details + last 10 */}
        <TelemetryPanel token={token} />
      </main>
    </div>
  );
}

export default Dashboard;
