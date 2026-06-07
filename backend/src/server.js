import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware Setup
app.use(cors({ origin: "*" }));
app.use(express.json());

// Base Health Check Route
app.get("/api/health", async (req, res) => {
  try {
    const dbStatus = await pool.query("SELECT NOW()");
    res.json({
      status: "UP",
      database: "CONNECTED",
      timestamp: dbStatus.rows[0].now
    });
  } catch (error) {
    res.status(500).json({
      status: "UP",
      database: "DISCONNECTED",
      error: error.message
    });
  }
});

// API Routes Boilerplate Placeholders
app.get("/api/trades", (req, res) => {
  res.json({ message: "Trades GET API endpoint boilerplate" });
});

app.post("/api/trades", (req, res) => {
  res.status(201).json({ message: "Trades POST API endpoint boilerplate" });
});

app.get("/api/signals", (req, res) => {
  res.json({ message: "Signals GET API endpoint boilerplate" });
});

app.get("/api/journal", (req, res) => {
  res.json({ message: "Journal GET API endpoint boilerplate" });
});

// Start Express Listener
app.listen(PORT, () => {
  console.log(`CodeAurora Quant Backend operational on port ${PORT}`);
});
