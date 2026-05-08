const db = require("../config/db");

const createList = (req, res) => {
  const { title, description } = req.body;
  const id = req.user.id;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const uuid = require("uuid").v4();
  const query =
    "INSERT INTO lists (title, description, user_id, uuid) VALUES (?, ?, ?, ?)";
  db.query(query, [title, description, id, uuid], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    res
      .status(201)
      .json({ message: "List created successfully", listId: uuid });
  });
};

const getLists = (req, res) => {
  const id = req.user.id;

  const query = `SELECT 
    l.title, 
    SUM(CASE WHEN t.status = 'pending' THEN 1 ELSE 0 END) AS pending_tasks, 
    SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS completed_tasks,
    SUM(CASE WHEN t.status IS NOT NULL AND t.status <> 'deleted' THEN 1 ELSE 0 END) AS total_tasks 
FROM lists l
LEFT JOIN tasks t ON l.uuid = t.list_id AND t.created_by = ?
GROUP BY l.title, l.id;`;

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    res.json(results);
  });
};

const shareList = (req, res) => {
  const { listId } = req.params;

  const checkIfShared = "select is_shared from lists where uuid = ?";
  db.query(checkIfShared, [listId], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: "List not found" });
    }
    if (results[0].is_shared) {
      return res.status(400).json({ message: "List is already shared" });
    }
    const shareQuery = "update lists set is_shared = true where uuid = ?";

    db.query(shareQuery, [listId], (err, results) => {
      if (err) {
        console.error("Database error:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      res.json({
        message: "List shared successfully",
        listLink: `http://localhost:3000/lists/shared/${listId}`,
      });
    });
  });
};

const renameList = (req, res) => {
  const { listId } = req.params;
  const { newTitle } = req.body;
  const id = req.user.id;

  const query = "update lists set title = ? where uuid = ? and user_id = ?";
  db.query(query, [newTitle, listId, id], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.affectedRows === 0) {
      return res
        .status(404)
        .json({ message: "List not found or unauthorized" });
    }
    res.json({ message: "List renamed successfully" });
  });
};

module.exports = {
  createList,
  getLists,
  shareList,
  renameList,
};
