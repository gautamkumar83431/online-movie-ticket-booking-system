// src/pages/TicketDetails.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Card, Container } from "react-bootstrap";
import "./TicketFormDetails.css"
export default function TicketDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { ticketData, name, email, cart } = location.state || {};

  if (!ticketData) {
    return <p>No ticket details available.</p>;
  }

  const totalAmount = ticketData.totalPrice + cart.reduce((s, i) => s + i.price * i.qty, 0) + 50;

  return (
    <Container className="py-4">
    <Card className="shadow-lg p-4 ticket-details-card">
  <h3 className="text-center">🎟 Your Ticket</h3>
  <hr />

  {/* User Info */}
  <p><b>👤 Name:</b> {name}</p>
  <p><b>📧 Email:</b> {email}</p>
  <hr />

  {/* Movie Details */}
  <p><b>🎬 Movie:</b> {ticketData.title}</p>
  <p><b>📍 City:</b> {ticketData.city}</p>
  <p><b>🏛 Theater:</b> {ticketData.theater}</p>
  <p><b>📅 Date:</b> {ticketData.date}</p>
  <p><b>🔊 Format:</b> {ticketData.format}</p>
  <p><b>🕒 Time:</b> {ticketData.time}</p>
  <p><b>💺 Seats:</b> {ticketData.seats.join(", ")}</p>

  {/* Food Items */}
  {cart.length > 0 && (
    <>
      <h6>🍿 Food & Beverages</h6>
      {cart.map((item) => (
        <p key={item.id}>{item.name} x{item.qty} — ₹{item.price * item.qty}</p>
      ))}
    </>
  )}

  <hr />
  <p><b>🎟 Ticket Price:</b> ₹{ticketData.totalPrice}</p>
  <p><b>GST:</b> ₹50.00</p>
  <h5 className="text-danger">✅ Total Paid: ₹{totalAmount}</h5>
  <hr />

  {/* Action Buttons */}
  <div className="d-flex gap-2 flex-wrap">
    <Button variant="primary">📤 Share</Button>
    <Button variant="warning">✏️ Edit</Button>
    <Button variant="danger">❌ Cancel</Button>
    <Button variant="success" onClick={() => window.print()}>🖨 Print</Button>
    <Button variant="secondary">💾 Save as PDF</Button>
    <Button variant="dark" onClick={() => navigate("/")}>🏠 Back to Home</Button>
  </div>
</Card>

    </Container>
  );
}
