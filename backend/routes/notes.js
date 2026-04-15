// routes/notes.js
const router = require("express").Router();
const Note = require("../models/Note");
const auth = require("../middleware/auth");

// SEND NOTE
router.post("/send", auth, async (req, res) => {
  const { receiver, content, anonymous } = req.body;

  const note = new Note({
    sender: req.user.rollNo,
    receiver,
    content,
    anonymous,
  });

  await note.save();
  res.send("Note sent");
});

// INBOX
router.get("/inbox", auth, async (req, res) => {
  const notes = await Note.find({ receiver: req.user.rollNo });
  res.json(notes);
});

// HISTORY
router.get("/sent", auth, async (req, res) => {
  const notes = await Note.find({ sender: req.user.rollNo });
  res.json(notes);
});

module.exports = router;