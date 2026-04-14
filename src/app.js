const express = require("express");
const pool = require("./db");

// ROUTES
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

// MIDDLEWARE
const auth = require("./middleware/authMiddleware");

const app = express();
app.use(express.json());

// ROUTES
app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

// TEST
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});
