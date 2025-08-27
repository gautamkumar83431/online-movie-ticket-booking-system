import React from "react";
import "./AboutUs.css";
import team1 from "./team1.jpg";
import team3 from "./team3.jpg";
const AboutUs = () => {
  return (
    <div className="aboutus">
      {/* Hero Section */}
      <section className="aboutus-hero">
        <h1>About MovieBooking</h1>
        <p>
          Your one-stop destination for booking movie tickets easily, securely,
          and at the best prices.
        </p>
      </section>

      {/* Company Info */}
      <section className="aboutus-content">
        <h2>Who We Are</h2>
        <p>
          At MovieBooking, we’re passionate about movies and committed to making
          ticket booking effortless. From the latest blockbusters to indie
          gems, we bring the magic of cinema right to your fingertips.
        </p>

        <h2>Our Mission</h2>
        <p>
          To provide a seamless and enjoyable ticket booking experience, with
          fast, secure payments, and unbeatable deals. We aim to make movie
          watching more accessible and fun for everyone.
        </p>
      </section>

      {/* Team Section */}
      <section className="aboutus-team">
        <h2>Meet Our Team</h2>
        <div className="team-members">
        <div className="team-card">
        <img src={team1} alt="Team Member" />
        <h3>Gautam Kumar</h3>
        <p>Developer Frontend & Backend UI/UX</p>
        </div>

          <div className="team-card">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
            />
            <h3>Aditya Raj</h3>
            <p>Explain Frontend & Backend</p>
          </div>
          <div className="team-card">
            <img src={team3} alt="Team Member"/>
            <h3>Kundan Kumar</h3>
            <p>Design Report / Project Review</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
