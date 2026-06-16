import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import hotelRoutes from "./src/routes/hotel.routes.js";

const mongoURI = "mongodb://127.0.0.1:27017/hotel-reserv_db";
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
  });

const app = express();
const port = 3000;

const corsOptions = {
  origin: "http://localhost:3000",
  optionsSuccessStatus: 200,
};

app.use(express.json());
app.use(cors(corsOptions));

app.use("/hotel", hotelRoutes);

app.listen(port, () => {
  console.log(`Server is running on: http://localhost:${port}`);
});
