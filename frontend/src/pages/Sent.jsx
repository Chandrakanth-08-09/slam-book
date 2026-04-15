// pages/Sent.js
import { useEffect, useState } from "react";
import API from "../api";

export default function Sent() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await API.get("/notes/sent");
        setNotes(res.data);
      } catch (error) {
        console.error("Failed to fetch sent messages:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  if (loading) {
    return (
  <div className="container">
    <h3>📤 Sent Messages</h3>

    {notes.map((n, i) => (
      <div key={i} className="card">
        <p><b>To:</b> {n.receiver}</p>
        <p>{n.content}</p>
      </div>
    ))}
  </div>
);
  }

  return (
    <div className="page">
      <h2>📤 Sent Messages</h2>
      <p style={{ textAlign: 'center', marginBottom: '30px', color: 'var(--gray)' }}>
        Messages you've shared with friends
      </p>

      {notes.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📝</div>
          <h3>No messages sent yet</h3>
          <p>You haven't sent any messages. Start sharing with your friends!</p>
        </div>
      ) : (
        notes.map((note, i) => (
          <div key={i} className="note">
            <p className="sender">👤 To: {note.receiver}</p>
            <p className="content">{note.content}</p>
          </div>
        ))
      )}
    </div>
  );
}