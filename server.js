// JavaScript Document
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("BU Feedback API is running ✅

");
});

// Receive feedback

app.post("/feedback", (req, res) => {
  const { name, topic, faculty, detail } = req.body;

  console.log("📩

 New Feedback Received:");
  console.log("Name :", name);
  console.log("Topic :", topic);
  console.log("Faculty :", faculty);
  console.log("Detail :", detail);
  console.log("-----------------------------");

  res.json({
    status: "success",
    message: "Feedback received. Thank you 😊

"
  });
});

app.listen(PORT, () => {
  console.log(🚀
 Server is running on port ${PORT});
});
