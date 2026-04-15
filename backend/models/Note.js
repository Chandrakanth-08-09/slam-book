// models/Note.js
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  content: String,
  anonymous: Boolean,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Note", noteSchema);