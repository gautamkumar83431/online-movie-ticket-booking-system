// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./Navbar.css";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   // ✅ Load user from localStorage on mount
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//     navigate("/"); // redirect home
//   };

//   return (
//     <nav className="navbar">
//       <h2 className="logo">🎬 Movie Booking</h2>

//       <div className="menu-icon" onClick={toggleMenu}>
//         {isOpen ? "✖" : "☰"}
//       </div>

//       <ul className={`nav-links ${isOpen ? "active" : ""}`}>
//         <li>
//           <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
//         </li>
//         <li>
//           <Link to="/movies" onClick={() => setIsOpen(false)}>Movies</Link>
//         </li>
//         <li>
//           <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
//         </li>
//         <li>
//           <Link to="/aboutus" onClick={() => setIsOpen(false)}>About Us</Link>
//         </li>
//         <li>
//           <Link to="/contactus" onClick={() => setIsOpen(false)}>Contact Us</Link>
//         </li>
//         <p>
//           <Link to="/auth" onClick={() => setIsOpen(false)} className="adminauth">Admin Login</Link>
//         </p>

//         {/* ✅ Show Login / Logout button */}
//         {user ? (
//           <li>
//             <button onClick={handleLogout} className="logout-btn">Logout</button>
//           </li>
//         ) : (
//           <li>
//             <Link to="/auth" onClick={() => setIsOpen(false)}>Login / Register</Link>
//           </li>
//         )}
//       </ul>
//     </nav>
//   );
// }


import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import userIcon from "../assets/userIcon.jpeg"; // ✅ use your uploaded icon

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // ✅ redirect home
  };

  return (
    <nav className="navbar">
      <h2 className="logo">🎬 Movie Booking</h2>

      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? "✖" : "☰"}
      </div>

      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        </li>
        <li>
          <Link to="/movies" onClick={() => setIsOpen(false)}>Movies</Link>
        </li>
        <li>
          <Link to="/cart" onClick={() => setIsOpen(false)}>Cart</Link>
        </li>
        <li>
          <Link to="/aboutus" onClick={() => setIsOpen(false)}>About Us</Link>
        </li>
        <li>
          <Link to="/contactus" onClick={() => setIsOpen(false)}>Contact Us</Link>
        </li>
        <p>
          <Link to="/auth" onClick={() => setIsOpen(false)} className="adminauth">
            Admin Login
          </Link>
        </p>

        {/* ✅ Show User when logged in */}
        {user ? (
          <li className="user-info">
            <img src={userIcon} alt="User" className="user-icon" />
            <span className="username">{user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </li>
        ) : (
          <li>
            <Link to="auth" onClick={() => setIsOpen(false)}>Login / Register</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
