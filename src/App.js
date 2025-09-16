import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Navbar from "./Components/NavBar";
import Movies from "./Pages/Movies";
import Favorites from "./Pages/Favorites";
import MovieDetails from "./Pages/MovieDetails";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Switch>
          <Route exact path="/" component={Movies} />
          <Route path="/favorites" component={Favorites} />
          <Route path="/movie/:id" component={MovieDetails} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />



        </Switch>
      </div>
    </Router>
  );
}

export default App;
