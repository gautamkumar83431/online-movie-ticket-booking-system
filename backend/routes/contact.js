import express from "express";
import Contact from "../models/Contact.js"; // add .js extension when using ESM

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ success: false, message: "All fields required" });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.json({
      success: true,
      message: "Message received! We'll get back to you soon.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router; // ✅ ES module export
