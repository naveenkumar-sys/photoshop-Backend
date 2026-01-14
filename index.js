import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./Database/db.config.js";

//dotenv configuration
dotenv.config();

//app initialization
const app = express();

//default middleware
app.use(express.json());

// 3rd party middleware
app.use(cors());

//default routes
app.get("/", (req, res) => {
  res.status(200).send("Welcome to backend");
});

//call connectDB
connectDB();

//port access
const port = process.env.PORT || 5000;

//starting the server
app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});
