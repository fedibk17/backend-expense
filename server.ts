import express, { Request, Response } from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes";
import  transaction from "./routes/transRoute";
import goalRoutes from "./routes/goalRoutes";
import editRoutes from "./routes/editRoutes";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.DB_PORT || 5000;
const connectDB = require("./config/database.ts");
const cookieParser = require("cookie-parser");


connectDB(); // call connectDB


app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5000"
}));

app.get("/", (req: Request, res: Response) => {
  res.send("hello");
});

app.use("/auth", authRoutes);
app.use("/transactions", transaction);
app.use("/goal", goalRoutes);
app.use("/profile", editRoutes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
mongoose.connection.once("open", () => {
  console.log("Connected to database");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); 
  });
}); 

mongoose.connection.on("error", (err) => {
  console.error(err);
});