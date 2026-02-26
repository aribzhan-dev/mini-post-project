import dotenv from "dotenv";
dotenv.config();

const MONGOOSE_URI = process.env.MONGOOSE_URI;
const PORT = process.env.PORT;
const JWT_SECRET = process.env.JWT_SECRET;

const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("./middleware/authMiddleware");
const User = require("./models/User");
const Post = require("./models/Post");
const app = express();


app.use(express.json());



mongoose.connect(MONGOOSE_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));




app.get("/profile", authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.userId);
  res.json(user);
});

app.get("/", (req, res) => {
    res.send("API is working");
})



app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`))