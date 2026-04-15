// src/pages/ChangePassword.jsx
import { useState } from "react";
import API from "../api";

export default function ChangePassword() {
  const [password, setPassword] = useState("");

  const updatePassword = async () => {
    if (!password) return alert("Enter new password");

    try {
      await API.post("/auth/change-password", {
        newPassword: password,
      });

      alert("Password updated successfully");
      setPassword("");
    } catch (error) {
      alert("Error updating password: " + (error.response?.data || error.message));
    }
  };

  return (
    <div className="container">
      <h3>🔒 Change Password</h3>

      <input
        type="password"
        placeholder="New password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={updatePassword}>Update Password</button>
    </div>
  );
}