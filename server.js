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

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => { console.error("Mongo error:", err.message); process.exit(1); });

app.get("/api", (_req, res) => res.json({ ok: true }));

app.use("/api/expenses", expenseRoutes);
app.use("/api/incomes", incomeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 API on ${PORT}`));
