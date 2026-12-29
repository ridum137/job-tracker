const cors = require("cors");
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.json());
const applicationRoutes = require("./routes/applicationRoutes");
console.log("Application routes loaded");

app.use("/api/applications", applicationRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("JobTracker Backend is running!");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
  });
  require("dotenv").config();
  console.log("Mongo URI exists:", !!process.env.MONGO_URI);