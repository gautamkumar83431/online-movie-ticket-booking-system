// src/pages/PaymentPage.js
import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Tab,
  Nav,
  Modal,
} from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import "./payment.css";

export default function PaymentPage() {
  const [paymentData, setPaymentData] = useState(null);
  const [contact, setContact] = useState({ email: "", phone: "" });
  const [showModal, setShowModal] = useState(false);
  const [selectedUPI, setSelectedUPI] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Get user info from login/signup
  const { name, email } = location.state || {};
  const storedUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const storedData = localStorage.getItem("paymentData");
    if (storedData) {
      setPaymentData(JSON.parse(storedData));
    } else {
      navigate("/cart");
    }
  }, [navigate]);

  if (!paymentData) return null;

  const { ticketData, cart, ticketType, totalPrice } = paymentData;

  // List of UPI payment options
  const upiOptions = [
    { name: "Google Pay", logo: "/images/google-pay.png", qr: "/images/qr-googlepay.png" },
    { name: "Amazon Pay UPI", logo: "/images/amazon-pay.png", qr: "/images/qr-amazonpay.png" },
    { name: "BHIM", logo: "/images/untitledbhim.png", qr: "/images/qr-bhim.png" },
    { name: "Paytm", logo: "/images/paytm.png", qr: "/images/qr-paytm.png" },
    { name: "PhonePe", logo: "/images/phonepe.webp", qr: "/images/qr-phonepe.png" },
    { name: "Other UPI", logo: "/images/upi.png", qr: "/images/qr-upi.png" }
  ];

  // Open modal for selected UPI
  const handleUPIClick = (upi) => {
    setSelectedUPI(upi);
    setShowModal(true);
  };

  // ✅ Handle successful payment (save ticket in MongoDB + navigate)
  const handlePaymentSuccess = async () => {
    const ticketDetails = {
      userName: name || storedUser?.name,
      userEmail: email || storedUser?.email,
      movieTitle: ticketData.title,
      city: ticketData.city,
      theater: ticketData.theater,
      showDate: ticketData.date,
      showTime: ticketData.time,
      format: ticketData.format,
      seats: ticketData.seats,
      ticketType: ticketType,
      ticketPrice: ticketData.totalPrice,
      foodItems: cart,
      gst: 50,
      totalAmount: ticketData.totalPrice + cart.reduce((s, i) => s + i.price * i.qty, 0) + 50,
    };

    try {
      const res = await fetch("http://localhost:5000/api/tickets/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticketDetails),
      });
      const data = await res.json();

      if (data.success) {
        localStorage.setItem("ticketDetails", JSON.stringify(ticketDetails));
        setShowModal(false);

        // Navigate to TicketDetails page
        navigate("/ticketdetails", {
          state: { ticketData, name: ticketDetails.userName, email: ticketDetails.userEmail, cart }
        });
      }
    } catch (err) {
      console.error("Error saving ticket:", err);
    }
  };

  return (
    <Container fluid className="py-4">
      {/* ✅ User greeting */}
      <div className="mb-3 text-center text-white">
        <h4>Welcome {name || storedUser?.name}</h4>
        <p>{email || storedUser?.email}</p>
      </div>

      <Row>
        {/* LEFT SIDE - Payment Form */}
        <Col md={8}>
          {/* Contact Details */}
          <Card className="mb-3 shadow-sm">
            <Card.Header className="bg-danger text-white">
              Share your Contact Details
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <Form.Control
                    type="email"
                    placeholder="Email Address"
                    value={contact.email}
                    onChange={(e) =>
                      setContact({ ...contact, email: e.target.value })
                    }
                  />
                </Col>
                <Col md={4}>
                  <Form.Control
                    type="tel"
                    placeholder="Phone Number"
                    value={contact.phone}
                    onChange={(e) =>
                      setContact({ ...contact, phone: e.target.value })
                    }
                  />
                </Col>
                <Col md={2}>
                  <Button className="w-100" variant="danger">
                    Continue
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Offers */}
          <Card className="mb-3 shadow-sm">
            <Card.Header>Unlock offers or Apply Promocodes</Card.Header>
            <Card.Body>
              <Form.Control placeholder="Enter Promo Code" />
              <Button variant="secondary" className="mt-2">
                Apply
              </Button>
            </Card.Body>
          </Card>

          {/* Payment Methods */}
          <Card className="shadow-sm">
            <Card.Header className="bg-danger text-white">
              Payment Options
            </Card.Header>
            <Card.Body>
              <Tab.Container defaultActiveKey="upi">
                <Row>
                  <Col sm={4}>
                    <Nav variant="pills" className="flex-column">
                      <Nav.Item>
                        <Nav.Link eventKey="quickpay">QuickPay</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="upi">Pay by any UPI App</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="card">Debit/Credit Card</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="netbanking">Net Banking</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="wallet">Mobile Wallets</Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Col>
                  <Col sm={8}>
                    <Tab.Content>
                      {/* QuickPay */}
                      <Tab.Pane eventKey="quickpay">
                        <p>Save time with QuickPay for your next booking!</p>
                      </Tab.Pane>

                      {/* UPI */}
                      <Tab.Pane eventKey="upi">
                        <Row className="g-3">
                          {upiOptions.map((upi) => (
                            <Col xs={6} key={upi.name}>
                              <Button
                                variant="light"
                                className="w-100 border text-start d-flex align-items-center gap-2"
                                onClick={() => handleUPIClick(upi)}
                              >
                                <img src={upi.logo} alt={upi.name} height="24" />
                                {upi.name}
                              </Button>
                            </Col>
                          ))}
                        </Row>
                      </Tab.Pane>

                      {/* Card */}
                      <Tab.Pane eventKey="card">
                        <Form>
                          <Form.Group className="mb-3">
                            <Form.Label>Card Number</Form.Label>
                            <Form.Control placeholder="XXXX XXXX XXXX XXXX" />
                          </Form.Group>
                          <Row>
                            <Col>
                              <Form.Group>
                                <Form.Label>Expiry</Form.Label>
                                <Form.Control placeholder="MM/YY" />
                              </Form.Group>
                            </Col>
                            <Col>
                              <Form.Group>
                                <Form.Label>CVV</Form.Label>
                                <Form.Control type="password" placeholder="XXX" />
                              </Form.Group>
                            </Col>
                          </Row>
                          <Button className="mt-3" variant="success">
                            Pay Now
                          </Button>
                        </Form>
                      </Tab.Pane>

                      {/* Net Banking */}
                      <Tab.Pane eventKey="netbanking">
                        <p>Select your bank and proceed.</p>
                      </Tab.Pane>

                      {/* Wallet */}
                      <Tab.Pane eventKey="wallet">
                        <p>Select your wallet and proceed.</p>
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </Card.Body>
          </Card>
        </Col>

        {/* RIGHT SIDE - Order Summary */}
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Header className="bg-light">
              <b>Order Summary</b>
            </Card.Header>
            <Card.Body>
              {/* 👤 User Info */}
              <p>👤 <b>{name || storedUser?.name}</b></p>
              <p>📧 {email || storedUser?.email}</p>
              <hr />

              {/* 🎟 Your Booking */}
              <h5>🎟 Your Booking</h5>
              <p><b>🎬 Movie:</b> {ticketData.title}</p>
              <p><b>📍 City:</b> {ticketData.city}</p>
              <p><b>🏛 Theater:</b> {ticketData.theater}</p>
              <p><b>📅 Date:</b> {ticketData.date}</p>
              <p><b>🔊 Format:</b> {ticketData.format}</p>
              <p><b>🕒 Time:</b> {ticketData.time}</p>
              <p><b>💺 Seats:</b> {ticketData.seats.join(", ")}</p>
              <p><b>🎟 Ticket Price:</b> ₹{ticketData.totalPrice}</p>

              {/* 🍿 Food Items */}
              {cart.length > 0 && (
                <>
                  <p className="mt-2"><b>🍿 Food & Beverages</b></p>
                  {cart.map((item) => (
                    <div key={item.id} className="d-flex justify-content-between">
                      <span>{item.name} x{item.qty}</span>
                      <span>₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </>
              )}

              <hr />

              {/* GST + Final Price */}
              <div className="d-flex justify-content-between">
                <span>GST Fees</span>
                <span>₹50.00</span>
              </div>

              <div className="d-flex justify-content-between text-danger mt-2">
                <b>✅ Amount Payable</b>
                <b>₹{ticketData.totalPrice + cart.reduce((sum, item) => sum + item.price * item.qty, 0) + 50}</b>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* QR Code Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Pay with {selectedUPI?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {selectedUPI && (
            <>
              {/* ✅ Movie & User Details */}
              <h5>🎬 {ticketData.title}</h5>
              <p>📍 {ticketData.city}</p>
              <p>🏛 {ticketData.theater}</p>
              <p>Seats: {ticketData.seats.join(", ")}</p>
              <p>Ticket Type: {ticketType}</p>
              <p>User: {name || storedUser?.name} ({email || storedUser?.email})</p>

              {cart.length > 0 && (
                <>
                  <h6>🍿 Food Items:</h6>
                  <ul>
                    {cart.map((item) => (
                      <li key={item.id}>
                        {item.name} x{item.qty} — ₹{item.price * item.qty}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {/* ✅ Your Booking Section */}
              <hr />
              <h5>🎟 Your Booking</h5>
              <p><b>🎬 Movie:</b> {ticketData.title}</p>
              <p><b>📍 City:</b> {ticketData.city}</p>
              <p><b>🏛 Theater:</b> {ticketData.theater}</p>
              <p><b>📅 Date:</b> {ticketData.date}</p>
              <p><b>🔊 Format:</b> {ticketData.format}</p>
              <p><b>🕒 Time:</b> {ticketData.time}</p>
              <p><b>💺 Seats:</b> {ticketData.seats.join(", ")}</p>
              <p><b>🎟 Ticket Price:</b> ₹{ticketData.totalPrice}</p>

              {/* ✅ QR Code & Payment Button */}
              <img
                src="/images/upiqr.jpg"
                alt="QR Code"
                style={{ maxWidth: "250px", marginBottom: "15px" }}
              />
              <h5 className="mb-3">
                Amount: ₹{totalPrice + cart.reduce((sum, item) => sum + item.price * item.qty, 0) + 50}
              </h5>
              <Button variant="success" onClick={handlePaymentSuccess}>
                Payment Successful
              </Button>
            </>
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
}
