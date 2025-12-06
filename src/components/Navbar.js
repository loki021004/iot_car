import React from "react";

function Navbar({ onLogout }) {
  return (
    <header className="navbar">
      <h1>AI-Enabled Smart Car – Drowsiness Detection</h1>
      <div className="navbar-right">
        <span>Logged in</span>
        <button style={{ marginLeft: "10px" }} onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
