import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import mongoose from "mongoose";
import expenseRoutes from "./src/routes/expenseRoutes.js";
import incomeRoutes from "./src/routes/incomeRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors({ origin: [process.env.FRONTEND_URL, "http://localhost:5173"] }));

// ✅ Root route to prevent 404 on "/"
app.get("/", (_req, res) => {
  res.send("✅ Smart Expense Tracker Backend is running");
});

// Health check for API
app.get("/api", (_req, res) => res.json({ ok: true }));

// API routes
app.use("/api/expenses", expenseRoutes);
app.use("/api/incomes", incomeRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 API on ${PORT}`));
