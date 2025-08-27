import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import authRoutes from "./routes/auth.js";
import adminAuthRoutes from "./routes/adminAuth.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import contactRoutes from "./routes/contact.js";


dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/contact", contactRoutes);

// Health
app.get("/health", (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI).then(() => {
  app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
});
