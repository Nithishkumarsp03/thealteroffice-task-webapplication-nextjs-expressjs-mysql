const express = require("express");
const router = express.Router();
const {createList} = require("../services/listController")
const {getLists} = require("../services/listController")
const {shareList} = require("../services/listController")
const {renameList} = require("../services/listController")

router.post("/createlist", createList);
router.get("/", getLists);
router.put("/sharelist/:listId", shareList);
router.put("/renamelist/:listId", renameList);

module.exports = router;