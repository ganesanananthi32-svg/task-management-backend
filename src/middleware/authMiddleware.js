const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) return res.status(401).send("No token");

    // 🔥 REMOVE "Bearer "
    const token = authHeader.split(" ")[1];

    if (!token) return res.status(401).send("No token");

    const decoded = jwt.verify(token, "secret");

    req.user = decoded;

    next();
  } catch (err) {
    console.error(err);
    res.status(401).send("Invalid token");
  }
}

module.exports = auth;
