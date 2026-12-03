
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "LaTurn",
    status: "online",
    version: "2.0.0"
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    server: "LaTurn",
    version: "2.0.0"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("LaTurn Server started!");
});
