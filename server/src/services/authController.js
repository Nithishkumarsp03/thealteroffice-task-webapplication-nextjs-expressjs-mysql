const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const db = require("../config/db");
const { emailRegex, passwordRegex } = require("../constants/helpers");

const Login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const user = results[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error("Error comparing passwords:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      const name = user.name;
      const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" },
      );
      res.json({ token, name });
    });
  });
};

const register = (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }

  if(!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  if(password.length < 8 || !passwordRegex.test(password)) {
    return res.status(400).json({ message: "Password should be 8 characters long, consists of 1 alphabet, 1 number and 1 uppercase and lowercase letter" });
  }

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
    if (results.length > 0) {
      return res.status(409).json({ message: "Email already exists" });
    }
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        console.error("Error hashing password:", err);
        return res.status(500).json({ message: "Internal server error" });
      }
      const insertQuery =
        "INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, ?)";
      db.query(insertQuery, [name, email, hashedPassword, new Date()], (err, result) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ message: "Internal server error" });
        }
        res.status(201).json({ message: "User registered successfully" });
      });
    });
  });
};

module.exports = {
  Login,
  register,
};
