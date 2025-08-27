import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contactus">
      <section className="contactus-header">
        <h1>Contact Us</h1>
        <p>
          Have questions or feedback? We'd love to hear from you.  
          Fill out the form below and our team will respond shortly.
        </p>
      </section>

      <section className="contactus-content">
        <form onSubmit={handleSubmit} className="contactus-form">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contactus-info">
          <h2>Get in Touch</h2>
          <p>Email: support@moviebooking.com</p>
          <p>Phone: +1 234 567 890</p>
          <p>Address: 123 Cinema Street, Movie City</p>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
