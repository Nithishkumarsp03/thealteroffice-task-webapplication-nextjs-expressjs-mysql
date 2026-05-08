const db = require("../config/db");

const createTask = (req, res) => {
  const { name, listId, tags } = req.body;
  const id = req.user.id;

  if (!name || !listId) {
    return res.status(400).json({ message: "Name and listId are required" });
  }

  const query =
    "INSERT INTO tasks (name, list_id, created_by, status, updated_by, created_at, updated_at) VALUES (?,?, ?, ?,?,?,?)";
  db.query(
    query,
    [name, listId, id, "pending", id, new Date(), new Date()],
    (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      const taskId = results.insertId;
      if(tags && tags.length > 0) {
        for(let tag of tags) {
          const tagQuery = "INSERT INTO tags (task_id, name, created_by) VALUES (?, ?, ?)";
          db.query(tagQuery, [taskId, tag, id], (err, tagResults) => {
            if (err) {
              console.error("Database error:", err);
            }
          });
        }
      }
      res
        .status(201)
        .json({ message: "Task created successfully", taskId: results.uuid });
    },
  );
};

const completeTask = (req, res) => {
  const { taskId } = req.params;
  const id = req.user.id;

  if (!taskId) {
    return res.status(400).json({ message: "Task ID is required" });
  }

  const checkQuery = "SELECT * FROM tasks WHERE id = ?";
  db.query(checkQuery, [taskId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (results[0].status === "completed") {
      return res.status(400).json({ message: "Task is already completed" });
    }
    const updateQuery =
      "UPDATE tasks SET status = 'completed', updated_by = ?, updated_at = ? WHERE id = ?";
    db.query(updateQuery, [id, new Date(), taskId], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      res.json({ message: "Task marked as completed" });
    });
  });
};

const getTasks = (req, res) => {
  const id = req.user.id;
  const query =
    "SELECT * FROM tasks WHERE created_by = ? AND status != 'deleted'";
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    res.json(results);
  });
};

const deleteTask = (req, res) => {
  const { taskId } = req.params;
  const id = req.user.id;
  if (!taskId) {
    return res.status(400).json({ message: "Task ID is required" });
  }
  const checkQuery = "SELECT * FROM tasks WHERE id = ?";
  db.query(checkQuery, [taskId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "Task not found" });
    }
    const updateQuery =
      "UPDATE tasks SET status = 'deleted', updated_by = ?, updated_at = ? WHERE id = ?";
    db.query(updateQuery, [id, new Date(), taskId], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      res.json({ message: "Task deleted successfully" });
    });
  });
};

module.exports = {
  createTask,
  completeTask,
  getTasks,
  deleteTask,
};
