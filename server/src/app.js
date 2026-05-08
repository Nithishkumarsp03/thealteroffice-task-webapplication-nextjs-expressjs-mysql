const express = require("express");
const app = express();
require("dotenv").config();
app.use(express.json());
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const listRoutes = require("./routes/listRoutes")
const authenticateToken = require("./middleware/privateroute").authenticateToken;

const api = process.env.API;
app.use(cors({
  origin: '*', // Or specify your allowed origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

app.get(`${api}/`, (req, res) => {
  res.send("Hello");
});
app.use(`${api}/auth`, authRoutes);
app.use(authenticateToken);

app.use(`${api}/tasks`, taskRoutes);
app.use(`${api}/lists`, listRoutes);

module.exports = app;
