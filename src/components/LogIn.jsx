import React from "react";
import "../styles/LoginPanel.css";

export default function LoginPanel({ open, onClose }) {
  return (
    <>
      
      {open && <div className="overlay" onClick={onClose}></div>}

      <div className={`panel ${open ? "show" : ""}`}>
        <button className="close" onClick={onClose}>×</button>

        <h2>Login</h2>
        <input type="text" placeholder="Phone number" />
        <button className="login-btn">LOGIN</button>
      </div>
    </>
  );
}
