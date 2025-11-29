const express = require("express");
const app = express();
const data = require("./data.json");

// Serve static files from the public folder
app.use(express.static("public"));

// Send first user from data
app.get("/api/user", (req, res) => {
  res.json(data.users[2]);
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
