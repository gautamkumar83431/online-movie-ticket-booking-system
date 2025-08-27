// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./SeatSelection.css";

// export default function SeatSelection() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const movie = location.state?.movie;

//   const [selectedDate, setSelectedDate] = useState("");
//   const [selectedMonth, setSelectedMonth] = useState("");
//   const [selectedDay, setSelectedDay] = useState("");
//   const [selectedType, setSelectedType] = useState("");
//   const [selectedFormat, setSelectedFormat] = useState("");
//   const [selectedTime, setSelectedTime] = useState("");
//   const [selectedSeats, setSelectedSeats] = useState([]);
//   const [bookedSeats, setBookedSeats] = useState([]);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [showModal, setShowModal] = useState(false);

//   const movieTypes = ["2D", "3D", "IMAX"];
//   const formats = ["Standard", "Dolby Atmos", "4DX"];
//   const times = ["11:00 AM", "03:00 PM", "06:00 PM", "09:00 PM"];
//   const seats = Array.from({ length: 30 }, (_, i) => i + 1);

//   const basePrices = {
//     "2D": 150,
//     "3D": 250,
//     "IMAX": 400,
//   };

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("bookedSeats")) || [];
//     setBookedSeats(saved);
//   }, []);

//   const seatKey = (seat) => {
//     return `${movie?.title}-${selectedMonth}-${selectedDay}-${selectedTime}-Seat${seat}`;
//   };

//   const toggleSeat = (seat) => {
//     if (!selectedType) {
//       alert("Please select movie type before choosing seats.");
//       return;
//     }

//     if (bookedSeats.includes(seatKey(seat))) {
//       alert("This seat is already booked!");
//       return;
//     }

//     setSelectedSeats((prev) => {
//       let updatedSeats;
//       if (prev.includes(seat)) {
//         updatedSeats = prev.filter((s) => s !== seat);
//       } else {
//         updatedSeats = [...prev, seat];
//       }

//       const seatPrice = basePrices[selectedType] || 0;
//       setTotalPrice(updatedSeats.length * seatPrice);
//       return updatedSeats;
//     });
//   };

//   // ✅ Proceed booking
//   const proceedBooking = () => {
//     const bookingData = {
//       title: movie.title,
//       date: `${selectedDay} ${selectedMonth}`,
//       type: selectedType,
//       format: selectedFormat,
//       time: selectedTime,
//       seats: selectedSeats,
//       totalPrice: totalPrice,
//     };

//     // Save to localStorage
//     localStorage.setItem("cartData", JSON.stringify(bookingData));

//     // Save booked seats to prevent double booking
//     const updatedBooked = [...bookedSeats, ...selectedSeats.map(seatKey)];
//     localStorage.setItem("bookedSeats", JSON.stringify(updatedBooked));
//     setBookedSeats(updatedBooked);

//     // Reset selections
//     setSelectedSeats([]);
//     setTotalPrice(0);

//     // Close modal & navigate
//     setShowModal(false);
//     navigate("/cart");
//   };

//   if (!movie) {
//     return <h2 style={{ textAlign: "center" }}>❌ No movie selected</h2>;
//   }

//   return (
//     <div className="seat-selection">
//       <h1>🎟 Seat Selection</h1>
//       <h2>{movie.title}</h2>

//       {/* ✅ Date Selection */}
//       <div className="selection-group">
//         <h3>📅 Select Date</h3>
//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => {
//             const date = new Date(e.target.value);
//             setSelectedDate(e.target.value);
//             setSelectedMonth(date.toLocaleString("default", { month: "long" }));
//             setSelectedDay(date.getDate());
//           }}
//           min={new Date().toISOString().split("T")[0]} // disable past dates
//         />
//       </div>

//       {/* Movie Type */}
//       <div className="selection-group">
//         <h3>🎥 Select Movie Type</h3>
//         <select
//           value={selectedType}
//           onChange={(e) => setSelectedType(e.target.value)}
//           disabled={!selectedDay}
//         >
//           <option value="">Select Type</option>
//           {movieTypes.map((t) => (
//             <option key={t} value={t}>
//               {t} - ₹{basePrices[t]}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Format */}
//       <div className="selection-group">
//         <h3>🔊 Select Special Format</h3>
//         <select
//           value={selectedFormat}
//           onChange={(e) => setSelectedFormat(e.target.value)}
//           disabled={!selectedType}
//         >
//           <option value="">Select Format</option>
//           {formats.map((f) => (
//             <option key={f} value={f}>
//               {f}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Showtime */}
//       <div className="time-selection">
//         <h3>🕒 Select Showtime</h3>
//         {times.map((time) => (
//           <button
//             key={time}
//             className={time === selectedTime ? "time-btn selected" : "time-btn"}
//             onClick={() => setSelectedTime(time)}
//             disabled={!selectedFormat}
//           >
//             {time}
//           </button>
//         ))}
//       </div>

//       {/* Seats */}
//       {selectedTime && (
//         <>
//           <h3>💺 Select Seats</h3>
//           <div className="seats-grid">
//             {seats.map((seat) => {
//               const booked = bookedSeats.includes(seatKey(seat));
//               return (
//                 <button
//                   key={seat}
//                   className={
//                     booked
//                       ? "seat booked"
//                       : selectedSeats.includes(seat)
//                       ? "seat selected"
//                       : "seat"
//                   }
//                   onClick={() => toggleSeat(seat)}
//                   disabled={booked}
//                 >
//                   {seat}
//                 </button>
//               );
//             })}
//           </div>
//           <h3 className="total-price">Total: ₹{totalPrice}</h3>
//         </>
//       )}

//       {/* Add to Cart Button */}
//       {selectedSeats.length > 0 && (
//         <button
//           className="btn-confirm-booking"
//           onClick={() => setShowModal(true)}
//         >
//           Add to Cart 🛒
//         </button>
//       )}

//       {/* Modal */}
//       {showModal && (
//         <div className="modal-overlayy">
//           <div className="modall">
//             <h2>📜 Terms & Conditions</h2>
//             <p>Please review your booking before proceeding:</p>
//             <ul>
//               <li>🎬 Movie: {movie.title}</li>
//               <li>
//                 📅 Date: {selectedDay} {selectedMonth}
//               </li>
//               <li>🎥 Type: {selectedType}</li>
//               <li>🔊 Format: {selectedFormat}</li>
//               <li>🕒 Time: {selectedTime}</li>
//               <li>💺 Seats: {selectedSeats.join(", ")}</li>
//               <li>💰 Total Price: ₹{totalPrice}</li>
//             </ul>
//             <p className="tnc-text">
//               By clicking "Proceed", you agree to our refund and cancellation
//               policies.
//             </p>
//             <div className="modal-buttons">
//               <button
//                 onClick={() => setShowModal(false)}
//                 className="btn-cancel"
//               >
//                 Cancel
//               </button>
//               <button onClick={proceedBooking} className="btn-proceed">
//                 Proceed ✅
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./SeatSelection.css";

export default function SeatSelection() {
  const location = useLocation();
  const navigate = useNavigate();
  const movie = location.state?.movie;
  const selectedCity = location.state?.city;
  const selectedTheater = location.state?.theater;

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const movieTypes = ["2D", "3D", "IMAX","None"];
  const formats = ["Standard", "Dolby Atmos", "4DX"];
  const times = ["11:00 AM", "03:00 PM", "06:00 PM", "09:00 PM"];
  const seats = Array.from({ length: 30 }, (_, i) => i + 1);

  const basePrices = {
    "2D": 150,
    "3D": 250,
    "IMAX": 400,
    "None": 120,
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("bookedSeats")) || [];
    setBookedSeats(saved);
  }, []);

  const seatKey = (seat) => {
    return `${movie?.title}-${selectedCity}-${selectedTheater}-${selectedMonth}-${selectedDay}-${selectedTime}-Seat${seat}`;
  };

  const toggleSeat = (seat) => {
    if (!selectedType) {
      alert("Please select movie type before choosing seats.");
      return;
    }

    if (bookedSeats.includes(seatKey(seat))) {
      alert("This seat is already booked!");
      return;
    }

    setSelectedSeats((prev) => {
      let updatedSeats;
      if (prev.includes(seat)) {
        updatedSeats = prev.filter((s) => s !== seat);
      } else {
        updatedSeats = [...prev, seat];
      }

      const seatPrice = basePrices[selectedType] || 0;
      setTotalPrice(updatedSeats.length * seatPrice);
      return updatedSeats;
    });
  };

  // ✅ Proceed booking
  const proceedBooking = () => {
    const bookingData = {
      title: movie.title,
      city: selectedCity,
      theater: selectedTheater,
      date: `${selectedDay} ${selectedMonth}`,
      type: selectedType,
      format: selectedFormat,
      time: selectedTime,
      seats: selectedSeats,
      totalPrice: totalPrice,
    };

    // Save to localStorage
    localStorage.setItem("cartData", JSON.stringify(bookingData));

    // Save booked seats to prevent double booking
    const updatedBooked = [...bookedSeats, ...selectedSeats.map(seatKey)];
    localStorage.setItem("bookedSeats", JSON.stringify(updatedBooked));
    setBookedSeats(updatedBooked);

    // Reset selections
    setSelectedSeats([]);
    setTotalPrice(0);

    // Close modal & navigate
    setShowModal(false);
    navigate("/cart");
  };

  if (!movie) {
    return <h2 style={{ textAlign: "center" }}>❌ No movie selected</h2>;
  }

  return (
    <div className="seat-selection">
      <h1>🎟 Seat Selection</h1>
      <h2>{movie.title}</h2>
      <p>
        📍 <strong>{selectedCity}</strong> — <em>{selectedTheater}</em>
      </p>

      {/* ✅ Date Selection */}
      <div className="selection-group">
        <h3>📅 Select Date</h3>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => {
            const date = new Date(e.target.value);
            setSelectedDate(e.target.value);
            setSelectedMonth(date.toLocaleString("default", { month: "long" }));
            setSelectedDay(date.getDate());
          }}
          min={new Date().toISOString().split("T")[0]} // disable past dates
        />
      </div>

      {/* Movie Type */}
      <div className="selection-group">
        <h3>🎥 Select Movie Type</h3>
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          disabled={!selectedDay}
        >
          <option value="">Select Type</option>
          {movieTypes.map((t) => (
            <option key={t} value={t}>
              {t} - ₹{basePrices[t]}
            </option>
          ))}
        </select>
      </div>

      {/* Format */}
      <div className="selection-group">
        <h3>🔊 Select Special Format</h3>
        <select
          value={selectedFormat}
          onChange={(e) => setSelectedFormat(e.target.value)}
          disabled={!selectedType}
        >
          <option value="">Select Format</option>
          {formats.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Showtime */}
      <div className="time-selection">
        <h3>🕒 Select Showtime</h3>
        {times.map((time) => (
          <button
            key={time}
            className={time === selectedTime ? "time-btn selected" : "time-btn"}
            onClick={() => setSelectedTime(time)}
            disabled={!selectedFormat}
          >
            {time}
          </button>
        ))}
      </div>

      {/* Seats */}
      {selectedTime && (
        <>
          <h3>💺 Select Seats</h3>
          <div className="seats-grid">
            {seats.map((seat) => {
              const booked = bookedSeats.includes(seatKey(seat));
              return (
                <button
                  key={seat}
                  className={
                    booked
                      ? "seat booked"
                      : selectedSeats.includes(seat)
                      ? "seat selected"
                      : "seat"
                  }
                  onClick={() => toggleSeat(seat)}
                  disabled={booked}
                >
                  {seat}
                </button>
              );
            })}
          </div>
          <h3 className="total-price">Total: ₹{totalPrice}</h3>
        </>
      )}

      {/* Add to Cart Button */}
      {selectedSeats.length > 0 && (
        <button
          className="btn-confirm-booking"
          onClick={() => setShowModal(true)}
        >
          Add to Cart 🛒
        </button>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlayy">
          <div className="modall">
            <h2>📜 Terms & Conditions</h2>
            <p>Please review your booking before proceeding:</p>
            <ul>
              <li>🎬 Movie: {movie.title}</li>
              <li>📍 City: {selectedCity}</li>
              <li>🏢 Theater: {selectedTheater}</li>
              <li>📅 Date: {selectedDay} {selectedMonth}</li>
              <li>🎥 Type: {selectedType}</li>
              <li>🔊 Format: {selectedFormat}</li>
              <li>🕒 Time: {selectedTime}</li>
              <li>💺 Seats: {selectedSeats.join(", ")}</li>
              <li>💰 Total Price: ₹{totalPrice}</li>
            </ul>
            <p className="tnc-text">
              By clicking "Proceed", you agree to our refund and cancellation policies.
            </p>
            <div className="modal-buttons">
              <button
                onClick={() => setShowModal(false)}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button onClick={proceedBooking} className="btn-proceed">
                Proceed ✅
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

