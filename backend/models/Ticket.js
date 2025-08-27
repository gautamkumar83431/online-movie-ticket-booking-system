// backend/models/Ticket.js
import mongoose from "mongoose";

const TicketSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  movieTitle: { type: String, required: true },
  city: String,
  theater: String,
  showDate: String, // keep string for simplicity
  showTime: String,
  format: String,
  seats: [String], // e.g. ["A1","A2"]
  ticketType: String,
  ticketPrice: Number,
  foodItems: [
    {
      name: String,
      qty: Number,
      price: Number,
    },
  ],
  gst: { type: Number, default: 50 },
  totalAmount: Number,
  status: { type: String, enum: ["Booked", "Cancelled"], default: "Booked" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Ticket", TicketSchema);
