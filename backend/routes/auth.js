import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { isValidEmail, isStrongPassword } from "../utils/validators.js";

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required." });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Invalid email format." });
    }
    if (!isStrongPassword(password)) {
      return res.status(400).json({ message: "Password must be at least 8 chars with a letter and a number." });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: "Email already in use." });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email: email.toLowerCase(), passwordHash });

    return res.status(201).json({ message: "Signup successful", user: { id: user._id, name, email } });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { sub: user._id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/auth/forgot
// Generates a reset code and logs it to the server console (demo).
router.post("/forgot", async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ message: "Valid email is required." });
    }
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(200).json({ message: "If that email exists, a reset code has been sent." });

    const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit
    const resetCodeHash = await bcrypt.hash(code, 10);
    const ttlMin = parseInt(process.env.RESET_CODE_TTL_MIN || "10", 10);
    const expiresAt = new Date(Date.now() + ttlMin * 60 * 1000);

    user.resetCodeHash = resetCodeHash;
    user.resetCodeExpiresAt = expiresAt;
    await user.save();

    // In production: send via email provider (SendGrid, SES, etc.)
    console.log(`🔐 Reset code for ${email}: ${code} (valid ${ttlMin} min)`);

    return res.json({ message: "Reset code sent (check console for demo)." });
  } catch (err) {
    console.error("Forgot error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST /api/auth/reset
// Validate code & set new password
router.post("/reset", async (req, res) => {
  try {
    const { email, code, newPassword } = req.body || {};
    if (!email || !code || !newPassword) {
      return res.status(400).json({ message: "Email, code and newPassword are required." });
    }
    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({ message: "Password must be at least 8 chars with a letter and a number." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !user.resetCodeHash || !user.resetCodeExpiresAt) {
      return res.status(400).json({ message: "Invalid or expired reset request." });
    }
    if (new Date() > new Date(user.resetCodeExpiresAt)) {
      return res.status(400).json({ message: "Reset code expired." });
    }
    const ok = await bcrypt.compare(code, user.resetCodeHash);
    if (!ok) return res.status(400).json({ message: "Invalid reset code." });

    user.passwordHash = await bcrypt.hash(newPassword, 12);
    user.resetCodeHash = null;
    user.resetCodeExpiresAt = null;
    await user.save();

    return res.json({ message: "Password has been reset." });
  } catch (err) {
    console.error("Reset error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
