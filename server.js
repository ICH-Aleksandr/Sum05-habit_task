import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
// import Habit from "./model/Habit.js";
// import Progress from "./model/Progress.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const dbURI = process.env.MONGO_URI || "uri";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello");
});
// ---------------------------------------------------------

// ---------------------------------------------------------
startServer();

async function startServer() {
  try {
    await mongoose.connect(dbURI);
    console.log("Successfully connected to MongoDB!");
    app.listen(port, () => {
      console.log(`Server is running at http://127.0.0.1:${port}`);
    });
  } catch (error) {
    console.error(error);
  }
}
