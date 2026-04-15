// pages/Login.js
import { useState } from "react";
import API from "../api";

export default function Login() {
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { rollNo, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Login failed. Please check your credentials.");
    }
  };

 return (
    <div className="container">
      <h2>🎓 Slam Book</h2>

      <input placeholder="Roll No" onChange={(e) => setRollNo(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={login}>Login</button>
    </div>
  );
}