import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import destinationroutes from "./route/destinationroutes.js";
import hotelroutes from "./route/hotelroutes.js";
import userRoute from "./route/userroutes.js";
import "./connection.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// For __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/api/destinations", destinationroutes);
app.use("/api/hotels", hotelroutes);
app.use("/api", userRoute);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
