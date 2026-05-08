const express = require("express");
const router = express.Router();
const {createList} = require("../services/taskController");
const {createTask} = require("../services/taskController");
const {completeTask} = require("../services/taskController");
const {getTasks} = require("../services/taskController");
const {deleteTask} = require("../services/taskController");

router.post("/createtask", createTask);
router.put("/completetask/:taskId", completeTask);
router.get("/", getTasks);
router.delete("/deletetask/:taskId", deleteTask);

module.exports = router;
