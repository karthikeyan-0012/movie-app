import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) {
    return <h2>Loading...</h2>;
  }

  const formattedDate = movie.release_date
    ? new Date(movie.release_date).toLocaleDateString()
    : "N/A";

  return (
    <div className="details-container">
      <Link to="/" className="back-btn">
        ← Back to Movies
      </Link>

      <h1>{movie.title}</h1>

      {Object.entries(movie).map(([key, value]) => {
        let displayValue = value;

        if (key === "release_date") {
          displayValue = formattedDate;
        }

        if (key === "runtime") {
          displayValue = `${value} minutes`;
        }

        if (typeof value === "object" && value !== null) {
          displayValue = JSON.stringify(value, null, 2);
        }

        return (
          <div key={key} className="field-row">
            <strong>{key}</strong>
            <span>{displayValue?.toString()}</span>
          </div>
        );
      })}
    </div>
  );
}

export default MovieDetails;