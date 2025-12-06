import React, { useState } from "react";
import { sendMoveCommand, setRemoteAccess } from "../services/api";

function ControlPanel({ token }) {
  const [remoteEnabled, setRemoteEnabled] = useState(false);
  const [infoMsg, setInfoMsg] = useState("");

  const handleRemoteToggle = async () => {
    try {
      const newState = !remoteEnabled;
      await setRemoteAccess(token, newState);
      setRemoteEnabled(newState);
      setInfoMsg(newState ? "Remote access enabled" : "Remote access disabled");
    } catch (err) {
      console.error(err);
      setInfoMsg("Failed to change remote access");
    }
  };

  const handleMove = async (direction) => {
    try {
      await sendMoveCommand(token, direction);
      setInfoMsg(`Command sent: ${direction}`);
    } catch (err) {
      console.error("Error sending command:", err);
      setInfoMsg("Failed to send command");
    }
  };

  return (
    <div className="card">
      <h2>Remote Access & Manual Control</h2>

      {/* Remote Access Button */}
      <div className="remote-section">
        <button className="enable-remote-btn" onClick={handleRemoteToggle}>
          {remoteEnabled ? "Disable Remote Access" : "Enable Remote Access"}
        </button>
        {infoMsg && <p className="remote-info-msg">{infoMsg}</p>}
      </div>

      {/* Manual Control Buttons */}
      <div className="remote-grid">
        <button
          className="remote-btn forward"
          onClick={() => handleMove("forward")}
        >
          Forward
        </button>
        <button
          className="remote-btn left"
          onClick={() => handleMove("left")}
        >
          Left
        </button>
        <button
          className="remote-btn stop"
          onClick={() => handleMove("stop")}
        >
          Stop
        </button>
        <button
          className="remote-btn right"
          onClick={() => handleMove("right")}
        >
          Right
        </button>
        <button
          className="remote-btn backward"
          onClick={() => handleMove("backward")}
        >
          Backward
        </button>
      </div>
    </div>
  );
}

export default ControlPanel;
