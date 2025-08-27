// src/pages/Cart.js
import React, { useEffect, useState } from "react";
import "./cart.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Modal, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const foodItems = [
  { id: 1, category: "Snacks", name: "Nachos", desc: "Nachos top with Cheese Dip (50g)", price: 200, size: "50g", calories: 232, img: "/images/nachos.webp" },
  { id: 2, category: "Beverages", name: "Coke 810ml", desc: "Coke 810ml", price: 300, size: "810ml", calories: 272, img: "/images/coke810.jpg" },
  { id: 3, category: "Beverages", name: "Masala Coke 810ml", desc: "Masala Coke 810ml", price: 400, size: "810ml", calories: 257, img: "/images/masalacoke810.jpg" },
  { id: 4, category: "Popcorn", name: "Jumbo Salted Popcorn", desc: "320g Jumbo Salted Popcorn", price: 130, size: "320g", calories: 1271, img: "/images/saltedpopcorn.webp" },
  { id: 5, category: "Popcorn", name: "Jumbo Caramel Popcorn", desc: "320g Jumbo Caramel Popcorn", price: 200, size: "320g", calories: 1252, img: "/images/caramelpopcorn.webp" },
  { id: 6, category: "Beverages", name: "Coke 580ml", desc: "Coke 580ml", price: 300, size: "580ml", calories: 225, img: "/images/coke580.jpg" },
  { id: 7, category: "Beverages", name: "Masala Coke 580ml", desc: "Masala Coke 580ml", price: 300, size: "580ml", calories: 225, img: "/images/masalacoke810.jpg" },
  { id: 8, category: "Popcorn", name: "Jumbo Cheese Popcorn", desc: "320g Jumbo Cheese Popcorn", price: 120, size: "320g", calories: 1320, img: "/images/cheesepopcorn.webp" },
  { id: 9, category: "Combos", name: "Nachos Combo", desc: "Nachos with Cheese Dip + Coke", price: 600, size: "250g", calories: 1537, img: "/images/nachoscombo.jpg" },
  { id: 10, category: "Beverages", name: "Cappuccino 150ml", desc: "Cappuccino 150ml", price: 220, size: "150ml", calories: 100, img: "/images/cappuccino.jpg" },
];

const categories = ["All", "Snacks", "Beverages", "Popcorn", "Combos"];

export default function Cart() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [ticketData, setTicketData] = useState(null);
  const [ticketType, setTicketType] = useState("M-Ticket");
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();
  const isSignedIn = Boolean(localStorage.getItem("user")); // check auth

  const ticketPrice = ticketData?.totalPrice || 0;

  useEffect(() => {
    const stored = localStorage.getItem("cartData");
    if (stored) {
      setTicketData(JSON.parse(stored));
    }
  }, []);

  const filteredItems = foodItems.filter(
    (item) =>
      (activeCategory === "All" || item.category === activeCategory) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProceedClick = () => {
    if (!isSignedIn) {
      navigate("/auth"); // redirect to login if not signed in
    } else {
      setShowModal(true); // ✅ now modal opens properly
    }
  };

  const handleConfirmPayment = () => {
    const paymentData = {
      ticketData,
      cart,
      ticketType,
      totalPrice: totalPriceAll,
    };
    localStorage.setItem("paymentData", JSON.stringify(paymentData));
    setShowModal(false);
    navigate("/payment");
  };

  const totalPriceAll =
    ticketPrice + cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (!ticketData) {
    return <h2 className="text-center mt-4">🛒 No tickets in cart yet</h2>;
  }

  return (
    <div className="container-fluid py-4">
      <div className="row">
        {/* Food Menu */}
        <div className="col-lg-8">
          <h3 className="mb-3">🍿 Grab a Bite!</h3>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search for snacks & drinks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="mb-3">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn me-2 mb-2 ${activeCategory === cat ? "btn-danger" : "btn-outline-danger"}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="row">
            {filteredItems.map((item) => (
              <div className="col-sm-6 col-md-4 mb-4" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <img src={item.img} alt={item.name} className="card-img-top" />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text small">{item.desc}</p>
                    <small className="text-muted">
                      {item.size} | {item.calories} kcal
                    </small>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <span className="fw-bold">₹{item.price}</span>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => addToCart(item)}
                      >
                        Add ➕
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="col-lg-4">
          <div className="cart-summary p-3 mt-3 mt-lg-0 bg-light rounded shadow-sm">
            <h5>🍽 Food & Drinks</h5>
            <div className="mb-4 p-3 bg-light rounded shadow-sm">
              <h3>🎟 Your Booking</h3>
              <p><b>🎬 Movie:</b> {ticketData.title}</p>
              <p><b>📍 City:</b> {ticketData.city}</p>          
              <p><b>🏛 Theater:</b> {ticketData.theater}</p> 
              <p><b>📅 Date:</b> {ticketData.date}</p>
              <p><b>🔊 Format:</b> {ticketData.format}</p>
              <p><b>🕒 Time:</b> {ticketData.time}</p>
              <p><b>💺 Seats:</b> {ticketData.seats.join(", ")}</p>
              <p><b>Ticket Price:</b> ₹{ticketPrice}</p>
            </div>
            {cart.length === 0 ? (
              <p className="text-muted">No snacks added yet</p>
            ) : (
              <ul className="list-group mb-3">
                {cart.map((item) => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      {item.name} <small className="text-muted">(x{item.qty})</small>
                    </div>
                    <div>
                      ₹{item.price * item.qty}
                      <button
                        className="btn btn-sm btn-outline-danger ms-2"
                        onClick={() => removeFromCart(item.id)}
                      >
                        ✖
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <h5>Select Ticket Type</h5>
            <div className="mb-3">
              <div className="form-check">
                <input
                  type="radio"
                  id="mticket"
                  className="form-check-input"
                  checked={ticketType === "M-Ticket"}
                  onChange={() => setTicketType("M-Ticket")}
                />
                <label htmlFor="mticket" className="form-check-label">
                  M-Ticket
                </label>
              </div>
              <div className="form-check">
                <input
                  type="radio"
                  id="boxoffice"
                  className="form-check-input"
                  checked={ticketType === "Box Office Pickup"}
                  onChange={() => setTicketType("Box Office Pickup")}
                />
                <label htmlFor="boxoffice" className="form-check-label">
                  Box Office Pickup
                </label>
              </div>
            </div>

            <h6>Total: ₹{totalPriceAll}</h6>

            <button
              className="btn btn-danger w-100 mt-3"
              onClick={handleProceedClick}
            >
              Proceed to Payment 💳
            </button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>💳 Confirm Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h5>🎬 Movie: {ticketData.title}</h5>
          <p><b>📍 City:</b> {ticketData.city}</p>
          <p><b>🏛 Theater:</b> {ticketData.theater}</p>
          <p><b>📅 Date:</b> {ticketData.date}</p>
          <p><b>🔊 Format:</b> {ticketData.format}</p>
          <p><b>🕒 Time:</b> {ticketData.time}</p>
          <p><b>💺 Seats:</b> {ticketData.seats.join(", ")}</p>
          <p><b>🎟 Ticket Type:</b> {ticketType}</p>
          <p><b>Ticket Price:</b> ₹{ticketPrice}</p>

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

          <hr />
          <h5 className="text-danger">✅ Total Payable: ₹{totalPriceAll}</h5>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            ❌ Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmPayment}>
            ✅ Confirm Payment
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
