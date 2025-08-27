// import React, { useState } from "react";
// import { moviesList } from "./moviesData"; 

// import { useNavigate } from "react-router-dom";
// import { Modal, Button } from "react-bootstrap";
// import "./movies.css";

// const Movies = () => {
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
//   const [selectedTrailer, setSelectedTrailer] = useState(null);

//   const [selectedCity, setSelectedCity] = useState(null);
//   const [selectedTheater, setSelectedTheater] = useState(null);

//   const navigate = useNavigate();

//   // ✅ Extract all unique cities
//   const allCities = [
//     ...new Set(moviesList.flatMap((movie) => Object.keys(movie.cities)))
//   ];

//   // ✅ Extract theaters for the selected city
//   const theatersForCity = selectedCity
//     ? [
//         ...new Set(
//           moviesList.flatMap((movie) =>
//             movie.cities[selectedCity] ? movie.cities[selectedCity] : []
//           )
//         )
//       ]
//     : [];

//   // ✅ Filter movies by city & theater
//   const filteredMovies = moviesList.filter((movie) => {
//     if (!selectedCity) return false; // no city selected yet
//     if (!movie.cities[selectedCity]) return false;
//     if (selectedTheater && !movie.cities[selectedCity].includes(selectedTheater))
//       return false;
//     return true;
//   });

//   // ✅ Booking handlers
//   const handleBookNow = (movie) => {
//     setSelectedMovie(movie);
//     setIsBookingModalOpen(true);
//   };

//   const closeBookingModal = () => {
//     setIsBookingModalOpen(false);
//     setSelectedMovie(null);
//   };

//   const confirmBooking = () => {
//     navigate("/seat-selection", {
//       state: { 
//         movie: selectedMovie,
//         city: selectedCity,
//         theater: selectedTheater
//       },
//     });
//   };

//   // ✅ Trailer handlers
//   const handleShowTrailer = (trailer) => {
//     setSelectedTrailer(trailer);
//   };

//   const handleCloseTrailer = () => {
//     setSelectedTrailer(null);
//   };

//   return (
//     <div className="movies-page">
//       <h1 className="movies-title">🎬 Now Showing</h1>

//       {/* City Filter */}
//       <div className="filter-navbar">
//         <div className="city-filter">
//           {allCities.map((city) => (
//             <button
//               key={city}
//               className={`filter-btn ${selectedCity === city ? "active" : ""}`}
//               onClick={() => {
//                 setSelectedCity(city);
//                 setSelectedTheater(null); // reset theater when city changes
//               }}
//             >
//               {city}
//             </button>
//           ))}
//         </div>

//         {/* Theater Filter (depends on city) */}
//         {selectedCity && (
//           <div className="theater-filter">
//             {theatersForCity.map((theater) => (
//               <button
//                 key={theater}
//                 className={`filter-btn ${
//                   selectedTheater === theater ? "active" : ""
//                 }`}
//                 onClick={() => setSelectedTheater(theater)}
//               >
//                 {theater}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Movies Grid */}
//       <div className="movies-grid">
//         {filteredMovies.length > 0 ? (
//           filteredMovies.map((movie) => (
//             <div className="movie-card" key={movie.id}>
//               <img
//                 src={movie.poster}
//                 alt={movie.title}
//                 className="movie-poster"
//               />
//               <div className="movie-info">
//                 <h3>{movie.title}</h3>
//                 <p>Genre: {movie.genre}</p>
//                 <p>⭐ {movie.rating}</p>
//                 <div className="buttons-row">
//                   <button
//                     className="btn-book"
//                     onClick={() => handleBookNow(movie)}
//                   >
//                     Book Now
//                   </button>
//                   <Button
//                     variant="primary"
//                     onClick={() => handleShowTrailer(movie.trailer)}
//                   >
//                     ▶ Watch Trailer
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           ))
//         ) : (
//           <p className="not-found">
//             ❌ No movies available in {selectedCity || "this city"}
//             {selectedTheater ? ` at ${selectedTheater}` : ""}.
//           </p>
//         )}
//       </div>

//       {/* Booking Modal */}
//       {isBookingModalOpen && selectedMovie && (
//         <div className="modale-overlaye" onClick={closeBookingModal}>
//           <div
//             className="modale-contentt"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <span className="modal-close" onClick={closeBookingModal}>
//               &times;
//             </span>
//             <h2>{selectedMovie.title}</h2>
//             <img
//               src={selectedMovie.poster}
//               alt={selectedMovie.title}
//               className="details-poster"
//             />
//             <p><strong>City:</strong> {selectedCity}</p>
//             <p><strong>Theater:</strong> {selectedTheater}</p>
//             <p><strong>Genre:</strong> {selectedMovie.genre}</p>
//             <p><strong>Rating:</strong> ⭐ {selectedMovie.rating}</p>
//             <p><strong>Duration:</strong> {selectedMovie.duration}</p>
//             <p><strong>Release Year:</strong> {selectedMovie.releaseYear}</p>
//             <p><strong>Director:</strong> {selectedMovie.director}</p>
//             <p><strong>Description:</strong> {selectedMovie.description}</p>
//             <button className="btn-confirm" onClick={confirmBooking}>
//               Confirm Booking
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Trailer Modal */}
//       <Modal
//         show={!!selectedTrailer}
//         onHide={handleCloseTrailer}
//         centered
//         size="lg"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>🎥 Movie Trailer</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedTrailer && (
//             <div className="video-container">
//               <iframe
//                 width="100%"
//                 height="400"
//                 src={selectedTrailer}
//                 title="Movie Trailer"
//                 frameBorder="0"
//                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                 allowFullScreen
//               />
//             </div>
//           )}
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default Movies;


import React, { useState } from "react";
import { moviesList } from "./moviesData";
import { useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import "./movies.css";

const Movies = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedTrailer, setSelectedTrailer] = useState(null);

  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedTheater, setSelectedTheater] = useState(null);

  const navigate = useNavigate();

  // ✅ Extract all unique cities (safe check for missing cities)
  const allCities = [
    ...new Set(
      moviesList.flatMap((movie) =>
        movie.cities ? Object.keys(movie.cities) : []
      )
    ),
  ];

  // ✅ Extract theaters for the selected city (safe check)
  const theatersForCity = selectedCity
    ? [
        ...new Set(
          moviesList.flatMap((movie) =>
            movie.cities && movie.cities[selectedCity]
              ? movie.cities[selectedCity]
              : []
          )
        ),
      ]
    : [];

  // ✅ Filter movies by city & theater (safe check)
  const filteredMovies = moviesList.filter((movie) => {
    if (!selectedCity) return false; // no city selected yet
    if (!movie.cities || !movie.cities[selectedCity]) return false;
    if (
      selectedTheater &&
      !movie.cities[selectedCity].includes(selectedTheater)
    )
      return false;
    return true;
  });

  // ✅ Booking handlers
  const handleBookNow = (movie) => {
    setSelectedMovie(movie);
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedMovie(null);
  };

  const confirmBooking = () => {
    navigate("/seat-selection", {
      state: {
        movie: selectedMovie,
        city: selectedCity,
        theater: selectedTheater,
      },
    });
  };

  // ✅ Trailer handlers
  const handleShowTrailer = (trailer) => {
    setSelectedTrailer(trailer);
  };

  const handleCloseTrailer = () => {
    setSelectedTrailer(null);
  };

  return (
    <div className="movies-page">
      <h1 className="movies-title">🎬 Now Showing</h1>

      {/* City Filter */}
      <div className="filter-navbar">
        <div className="city-filter">
          {allCities.length > 0 ? (
            allCities.map((city) => (
              <button
                key={city}
                className={`filter-btn ${
                  selectedCity === city ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedCity(city);
                  setSelectedTheater(null); // reset theater when city changes
                }}
              >
                {city}
              </button>
            ))
          ) : (
            <p>No cities available</p>
          )}
        </div>

        {/* Theater Filter (depends on city) */}
        {selectedCity && (
          <div className="theater-filter">
            {theatersForCity.length > 0 ? (
              theatersForCity.map((theater) => (
                <button
                  key={theater}
                  className={`filter-btn ${
                    selectedTheater === theater ? "active" : ""
                  }`}
                  onClick={() => setSelectedTheater(theater)}
                >
                  {theater}
                </button>
              ))
            ) : (
              <p>No theaters available in {selectedCity}</p>
            )}
          </div>
        )}
      </div>

      {/* Movies Grid */}
      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <img
                src={movie.poster}
                alt={movie.title}
                className="movie-poster"
              />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>Genre: {movie.genre}</p>
                <p>⭐ {movie.rating}</p>
                <div className="buttons-row">
                  <button
                    className="btn-book"
                    onClick={() => handleBookNow(movie)}
                  >
                    Book Now
                  </button>
                  <Button
                    variant="primary"
                    onClick={() => handleShowTrailer(movie.trailer)}
                  >
                    ▶ Watch Trailer
                  </Button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="not-foundd">
            ❌ Please Select City and Theater {selectedCity || "this city"}
            {selectedTheater ? ` at ${selectedTheater}` : ""}.
          </p>
        )}
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && selectedMovie && (
        <div className="modal-overlay" onClick={closeBookingModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="modal-close" onClick={closeBookingModal}>
              &times;
            </span>
            <h2>{selectedMovie.title}</h2>
            <img
              src={selectedMovie.poster}
              alt={selectedMovie.title}
              className="details-poster"
            />
            <p>
              <strong>City:</strong> {selectedCity}
            </p>
            <p>
              <strong>Theater:</strong> {selectedTheater}
            </p>
            <p>
              <strong>Genre:</strong> {selectedMovie.genre}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {selectedMovie.rating}
            </p>
            <p>
              <strong>Duration:</strong> {selectedMovie.duration}
            </p>
            <p>
              <strong>Release Year:</strong> {selectedMovie.releaseYear}
            </p>
            <p>
              <strong>Director:</strong> {selectedMovie.director}
            </p>
            <p>
              <strong>Description:</strong> {selectedMovie.description}
            </p>
            <button className="btn-confirm" onClick={confirmBooking}>
              Confirm Booking
            </button>
          </div>
        </div>
      )}

      {/* Trailer Modal */}
      <Modal
        show={!!selectedTrailer}
        onHide={handleCloseTrailer}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>🎥 Movie Trailer</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedTrailer && (
            <div className="video-container">
              <iframe
                width="100%"
                height="400"
                src={selectedTrailer}
                title="Movie Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Movies;
