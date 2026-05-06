const express = require('express'); // imports library
require("dotenv").config();
const cors = require('cors');

const ConnectDB = require("./src/config/dbconnection");
const authRoutes = require('./src/routes/authenticationRoutes');
const userprofileRoutes = require('./src/routes/userprofileRoutes');

const app = express();
app.use(cors());

app.use(express.json());

const port = process.env.PORT;

// Connect DB
ConnectDB();

// routes
app.use("/auth", authRoutes);
app.use("/api/userprofile", userprofileRoutes);
app.use("/uploads",express.static("uploads"));

// Default route
app.get("/", (req, res) => {
    res.send("Welcome to SkillSwap-backend");
});

// Start server
app.listen(port, () => {
    console.log("Server running on port", port);
});