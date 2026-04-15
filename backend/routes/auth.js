// routes/auth.js
const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");

// LOGIN
router.post("/login", async (req, res) => {
  const { rollNo, password } = req.body;

  const user = await User.findOne({ rollNo });
  if (!user) return res.status(400).send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).send("Wrong password");

  const token = jwt.sign({ rollNo }, "secret");
  res.json({ token });
});

// CHANGE PASSWORD
router.post("/change-password", auth, async (req, res) => {
  const { newPassword } = req.body;

  if (!newPassword) {
    return res.status(400).send("New password is required");
  }

  try {
    const hashed = await bcrypt.hash(newPassword, 10);

    await User.updateOne(
      { rollNo: req.user.rollNo },
      { password: hashed }
    );

    res.send("Password updated");
  } catch (error) {
    res.status(500).send("Error updating password");
  }
});

module.exports = router;