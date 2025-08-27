// backend/routes/ticketRoutes.js
import express from "express";
import Ticket from "../models/Ticket.js";

const router = express.Router();

// Save ticket
router.post("/book", async (req, res) => {
  try {
    const ticket = new Ticket(req.body);
    await ticket.save();
    res.status(201).json({ success: true, ticket });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// Fetch all tickets
router.get("/", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

// Fetch ticket by email
router.get("/:email", async (req, res) => {
  const tickets = await Ticket.find({ userEmail: req.params.email });
  res.json(tickets);
});

export default router;
