import { useState } from "react";

export default function Navbar({ setTab }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="nav-header">
        <h1>📘 Slam Book</h1>
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      <div className={`nav-menu ${open ? "open" : ""}`}>
        <button onClick={() => setTab("send")}>Send</button>
        <button onClick={() => setTab("inbox")}>Inbox</button>
        <button onClick={() => setTab("sent")}>History</button>
        <button onClick={() => setTab("password")}>Change Password</button>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}