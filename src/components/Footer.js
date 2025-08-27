import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Logo and About */}
        <div className="footer-section about">
          <h3>🎬 MovieBooking</h3>
          <p>
            Book your favorite movie tickets anytime, anywhere. Enjoy seamless booking,
            secure payments, and exclusive offers.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/movies">Movies</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
            <li><Link to="/contactus">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h4>Contact Us</h4>
          <p>Email: support@moviebooking.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MovieBooking. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
