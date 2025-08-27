import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import mongoose from "mongoose"; // we use mongoose instead of raw ObjectId

import Admins from "../models/Admin.js"; // make sure Admin.js uses ES export

const router = express.Router();

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔎 Find admin by email
    const admin = await Admins.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Admin not found" });

    // 🔑 Compare hashed password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    // 🎟 Create JWT token
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" }
    );

    res.json({
      token,
      admin: { id: admin._id, email: admin.email, name: admin.name || "Admin" },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router; // ✅ correct export for ES module
