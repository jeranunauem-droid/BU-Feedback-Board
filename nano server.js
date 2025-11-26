const express = require("express");
const cors = require("cors");
const AWS = require("aws-sdk");


AWS.config.update({ region: "us-east-1" });


const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = "bu-feedback-table";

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

  
  const feedbackId = Date.now().toString();

  console.log("📩


 New Feedback Received:");
  console.log("Name   :", name);
  console.log("Topic  :", topic);
  console.log("Faculty:", faculty);
  console.log("Detail :", detail);
  console.log("-----------------------------");

  const params = {
    TableName: TABLE_NAME,
    Item: {
      feedbackId,      // 
      name,
      topic,
      faculty,
      detail,
      createdAt: new Date().toISOString(),
    },
  };


  dynamo.put(params, (err) => {
    if (err) {
      console.error("❌


 Error saving to DynamoDB:", err);
      return res
        .status(500)
        .json({ status: "error", message: "Error saving feedback" });
    }

    console.log("✅


 Saved to DynamoDB:", params.Item);

    res.json({
      status: "success",
      message: "Feedback received. Thank you 😊


",
    });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(🚀

 Server is running on port ${PORT});
});// JavaScript Document