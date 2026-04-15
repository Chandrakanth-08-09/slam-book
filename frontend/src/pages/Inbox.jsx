// pages/Inbox.js
import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import API from "../api";

export default function Inbox() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await API.get("/notes/inbox");
        setNotes(res.data);
      } catch (error) {
        console.error("Failed to fetch inbox:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  const downloadPdf = () => {
    const doc = new jsPDF({ unit: "pt", format: "letter" });
    doc.setFontSize(18);
    doc.text("Inbox Messages", 40, 50);
    doc.setFontSize(12);

    if (notes.length === 0) {
      doc.text("No messages available.", 40, 80);
    } else {
      let y = 80;
      notes.forEach((note, index) => {
        const sender = note.anonymous ? "Anonymous" : note.sender;
        const title = `${index + 1}. ${sender}`;
        const contentLines = doc.splitTextToSize(note.content, 520);

        if (y + 40 > 750) {
          doc.addPage();
          y = 40;
        }

        doc.setFontSize(14);
        doc.text(title, 40, y);
        y += 18;
        doc.setFontSize(12);

        contentLines.forEach((line) => {
          if (y > 750) {
            doc.addPage();
            y = 40;
          }
          doc.text(line, 40, y);
          y += 16;
        });

        y += 18;
      });
    }

    doc.save("inbox-messages.pdf");
  };

  if (loading) {
    return (
      <div className="page">
        <h2>📥 Loading your inbox…</h2>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '20px'
      }}>
        <div>
          <h2>📬 Your Inbox</h2>
          <p style={{ textAlign: 'left', marginBottom: '0', color: 'var(--gray)' }}>
            Messages from your friends
          </p>
        </div>
        <button
          type="button"
          onClick={downloadPdf}
          disabled={notes.length === 0}
          style={{
            padding: '10px 18px',
            borderRadius: '8px',
            border: 'none',
            background: 'var(--primary, #1f8efa)',
            color: '#fff',
            cursor: notes.length === 0 ? 'not-allowed' : 'pointer'
          }}
        >
          ⬇️ Download PDF
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '4rem', marginBottom: '20px' }}>📭</div>
          <h3>No messages yet</h3>
          <p>Your inbox is empty. Messages from friends will appear here!</p>
        </div>
      ) : (
        notes.map((note, i) => (
          <div key={i} className="note">
            <p className={`sender ${note.anonymous ? 'anonymous' : ''}`}>
              {note.anonymous ? '🤫 Anonymous Friend' : `👤 ${note.sender}`}
            </p>
            <p className="content">{note.content}</p>
          </div>
        ))
      )}
    </div>
  );
}
