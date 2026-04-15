// pages/Send.js
import { useState } from "react";
import API from "../api";

export default function Send() {
  const [receiver, setReceiver] = useState("");
  const [content, setContent] = useState("");
  const [anonymous, setAnonymous] = useState(false);

  const send = async () => {
    if (!receiver.trim() || !content.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      await API.post("/notes/send", { receiver, content, anonymous });
      alert("✉️ Message sent successfully!");
      setReceiver("");
      setContent("");
      setAnonymous(false);
    } catch (error) {
      alert("Failed to send message. Please try again.");
    }
  };

  return (
  <div className="container">
    <h3>✉️ Send a Note</h3>

    <input placeholder="Receiver Roll No" onChange={(e) => setReceiver(e.target.value)} />

    <textarea placeholder="Write something memorable..." onChange={(e) => setContent(e.target.value)} />

    <label>
      <input type="checkbox" onChange={(e) => setAnonymous(e.target.checked)} />
      Send anonymously
    </label>

    <button id="send-btn" onClick={send}>
      Send
    </button>
  </div>
);
}