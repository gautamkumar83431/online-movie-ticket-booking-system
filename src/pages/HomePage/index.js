import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  // Hero background images
  const images = [
    "https://image.tmdb.org/t/p/original/9O1Iy9od7Cdddz5Rr8LbD4hMzbB.jpg",
    "https://image.tmdb.org/t/p/original/5GA3vV1aWWHTSDO5eno8V5zDo8r.jpg",
    "https://image.tmdb.org/t/p/original/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
    "https://image.tmdb.org/t/p/original/6agKYU5IQFpuDyUYPu39w7UCRrJ.jpg",
    "https://image.tmdb.org/t/p/original/9ykmtG8zb4cQfPZ7uH6wdj62H3j.jpg"
     
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Movie posters for marquee
  const moviePosters = [
    "https://image.tmdb.org/t/p/w300/9O1Iy9od7Cdddz5Rr8LbD4hMzbB.jpg",
    "https://image.tmdb.org/t/p/w300/5GA3vV1aWWHTSDO5eno8V5zDo8r.jpg",
    "https://image.tmdb.org/t/p/w300/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
    "https://image.tmdb.org/t/p/w300/6agKYU5IQFpuDyUYPu39w7UCRrJ.jpg",
    "https://image.tmdb.org/t/p/w300/9ykmtG8zb4cQfPZ7uH6wdj62H3j.jpg",
    "https://image.tmdb.org/t/p/w300/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    "https://image.tmdb.org/t/p/w300/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "https://image.tmdb.org/t/p/w300/bOFaAXmWWXC3Rbv4u4uM9ZSzRXP.jpg"
  ];

  // Change background image every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="home">
      {/* Hero Section */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      >
        <div className="hero-content">
          <h1>Welcome to 🎬 MovieBooking</h1>
          <p>Book your favorite movie tickets anytime, anywhere!</p>
          <Link to="/movies" className="btn-primary">
            Browse Movies
          </Link>
        </div>
      </section>

      {/* Movie Marquee Section */}
      <section className="marquee-section">
        <h2>🔥 Now Showing Many Movies Image </h2>
        <div className="marquee">
          <div className="marquee-content">
            {moviePosters.concat(moviePosters).map((poster, i) => (
              <img key={i} src={poster} alt={`Movie ${i}`} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🎟 Easy Booking</h3>
          <p>Book tickets in just a few clicks, no hassle!</p>
        </div>
        <div className="feature-card">
          <h3>💳 Secure Payments</h3>
          <p>Pay safely with multiple payment options.</p>
        </div>
        <div className="feature-card">
          <h3>⭐ Top Rated Movies</h3>
          <p>Enjoy the latest and most popular movies.</p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Ready for your next movie night?</h2>
        <Link to="/AdminAuth" className="btn-secondary">
          Create an Account
        </Link>
      </section>
    </div>
  );
};

export default Home;
