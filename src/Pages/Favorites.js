import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFavorite } from "../redux/actions";
import { Link } from "react-router-dom";

function Favorites() {
  const favorites = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  if (favorites.length === 0) {
    return <h2 className="text-center mt-4">No favorites yet ♥</h2>;
  }

  return (
    <div className="container mt-4">
      <h2>My Favorites ♥</h2>
      <div className="row">
        {favorites.map((movie) => (
          <div key={movie.id} className="col-md-3 mb-4">
            <div className="card h-100">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">{movie.title}</h5>
                <div className="d-flex justify-content-between align-items-center">
                  <Link to={`/movie/${movie.id}`} className="btn btn-primary">
                    Details
                  </Link>
                  <button
                    className="btn btn-danger"
                    onClick={() => dispatch(removeFavorite(movie.id))}
                  >
                    Remove ♥
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
