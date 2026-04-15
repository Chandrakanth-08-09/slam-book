// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://chandrakanth:ck@cluster0.48zsfkb.mongodb.net/slambook");

app.use("/auth", require("./routes/auth"));
app.use("/notes", require("./routes/notes"));

app.listen(5000, () => console.log("Server running"));