const jwt = require("jsonwebtoken");
const db = require("../config/db.js")

const authenticateToken = async (req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }

  const apiKey = req.headers["x-api-key"];
  if (apiKey && apiKey === API_SECRET_KEY) {
    return next();
  }
  
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Access denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded); 
    
    const [rows] = await db.promise().query("SELECT * FROM users WHERE ID = ?", [decoded.id]);
    // console.log("DB query result:", rows);
    
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (error) {
    console.error("Token validation error:", error);
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = { authenticateToken };
