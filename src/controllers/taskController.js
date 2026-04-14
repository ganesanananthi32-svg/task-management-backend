const pool = require("../db");

// ==============================
// CREATE TASK
// ==============================
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const result = await pool.query(
      "INSERT INTO tasks (title, description, user_id, organization_id) VALUES ($1,$2,$3,$4) RETURNING *",
      [title, description, req.user.userId, req.user.orgId],
    );

    // 🔥 AUDIT LOG (CREATE)
    await pool.query(
      "INSERT INTO audit_logs (user_id, action, task_id) VALUES ($1,$2,$3)",
      [req.user.userId, "CREATE", result.rows[0].id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating task");
  }
};

// ==============================
// GET TASKS (WITH PAGINATION)
// ==============================
exports.getTasks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    const result = await pool.query(
      "SELECT * FROM tasks WHERE organization_id=$1 LIMIT $2 OFFSET $3",
      [req.user.orgId, limit, offset],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching tasks");
  }
};

// ==============================
// UPDATE TASK
// ==============================
exports.updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const taskId = req.params.id;

    const result = await pool.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND organization_id=$4 RETURNING *",
      [title, description, taskId, req.user.orgId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 🔥 AUDIT LOG (UPDATE)
    await pool.query(
      "INSERT INTO audit_logs (user_id, action, task_id) VALUES ($1,$2,$3)",
      [req.user.userId, "UPDATE", taskId],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating task");
  }
};

// ==============================
// DELETE TASK
// ==============================
exports.deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;

    const result = await pool.query(
      "DELETE FROM tasks WHERE id=$1 AND organization_id=$2 RETURNING *",
      [taskId, req.user.orgId],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    // 🔥 AUDIT LOG (DELETE)
    await pool.query(
      "INSERT INTO audit_logs (user_id, action, task_id) VALUES ($1,$2,$3)",
      [req.user.userId, "DELETE", taskId],
    );

    res.send("Task deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting task");
  }
};
