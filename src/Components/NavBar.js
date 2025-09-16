import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const [query, setQuery] = useState("");
  const history = useHistory();

  const favoritesCount = useSelector((state) => state.favorites.length);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      history.push(`/?search=${query}`);
      setQuery("");
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        Movies
      </Link>

      <form className="d-flex mx-auto" onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search movies"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn btn-outline-light" type="submit">
          Search
        </button>
      </form>

      <div className="d-flex align-items-center">
        <Link to="/favorites" className="btn btn-outline-danger me-3">
          ♥ Favorites ({favoritesCount})
        </Link>
        <Link to="/login" className="btn btn-outline-light mx-2">
          Login
        </Link>
        <Link to="/register" className="btn btn-outline-warning">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
