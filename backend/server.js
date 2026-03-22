const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("Backend + DB connected 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


const User = require("./models/User");

app.get("/test-user", async (req, res) => {
  const user = await User.create({
    name: "Test User",
    email: "test@example.com",
    password: "123456",
  });

  res.json(user);
});
