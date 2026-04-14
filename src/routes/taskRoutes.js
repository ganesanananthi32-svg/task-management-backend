const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const auth = require("../middleware/authMiddleware");

// CREATE
router.post("/", auth, createTask);

// GET
router.get("/", auth, getTasks);

// UPDATE
router.put("/:id", auth, updateTask);

// DELETE
router.delete("/:id", auth, deleteTask);

module.exports = router;
