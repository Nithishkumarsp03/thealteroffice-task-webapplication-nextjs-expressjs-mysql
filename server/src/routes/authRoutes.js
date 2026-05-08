const express = require("express");
const router = express.Router();
const { Login } = require("../services/authController");
const { register } = require("../services/authController");

router.post("/login", Login);
router.post("/register", register);


module.exports = router;
