import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/actions";
import MyTitle from "../Components/MyTitle";

const API_KEY = "29cf44b93ca83bf48d9356395476f7ad";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const location = useLocation();

  const favorites = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  const query = new URLSearchParams(location.search).get("search");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        let url = "";
        if (query) {
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
        }
        const res = await axios.get(url);
        setMovies(res.data.results);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMovies();
  }, [page, query]);

  const isFavorite = (id) => favorites.some((m) => m.id === id);

  return (
    <div>
      <MyTitle head={query ? `Results for "${query}"` : "Popular Movies"} />
      <div className="row">
        {movies.map((movie) => (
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
                    className={`btn ${
                      isFavorite(movie.id) ? "btn-danger" : "btn-outline-danger"
                    }`}
                    onClick={() =>
                      isFavorite(movie.id)
                        ? dispatch(removeFavorite(movie.id))
                        : dispatch(addFavorite(movie))
                    }
                  >
                    ♥
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-center mt-4">
        <button
          className="btn btn-secondary mx-2"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <span className="align-self-center">Page {page}</span>
        <button
          className="btn btn-secondary mx-2"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Movies;
