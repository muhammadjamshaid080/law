import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./database/db.js";

import userRoute from "./routes/user.route.js";
import appointmentRoute from "./routes/appointments.js";

dotenv.config({ path: './.env' }); // load variables from .env

console.log('Environment variables:', {
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET
});

const app = express();
const PORT = process.env.PORT || 5000;

// connect to MongoDB
connectDB();

// CORS middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
  ],
  credentials: true,
}));

// parse JSON bodies
app.use(express.json());

// routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/appointments", appointmentRoute);

// health check
app.get("/", (req, res) => {
  res.send("🚀 Server is running & DB connected!");
});

// start server
app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
