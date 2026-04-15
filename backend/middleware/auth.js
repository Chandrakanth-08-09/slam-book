// middleware/auth.js
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const token = req.header("Authorization");
  console.log("Auth middleware - Token received:", token ? "Yes" : "No");

  if (!token) {
    console.log("No token provided");
    return res.status(401).send("No token");
  }

  try {
    const decoded = jwt.verify(token, "secret");
    console.log("Token decoded successfully for user:", decoded.rollNo);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Token verification failed:", error.message);
    res.status(400).send("Invalid token");
  }
};