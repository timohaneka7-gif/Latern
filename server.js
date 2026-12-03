
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "LaTurn",
    status: "online",
    version: "1.0.0",
    message: "Welcome to LaTurn Server!"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    server: "LaTurn"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`LaTurn server running on port ${PORT}`);
});
