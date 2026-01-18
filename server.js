// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
// Test route
app.get("/", (req, res) => {
    res.send("HireHubAI backend running 🚀");
});

// Dummy login
app.post("/login", (req, res) => {
    const { email } = req.body;
    res.json({ message: "Login successful", user: email });
});

// Dummy apply job
app.post("/apply", (req, res) => {
    res.json({ message: "Job applied successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
