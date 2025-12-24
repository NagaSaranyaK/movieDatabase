import React from 'react'
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import PopularMovies from './pages/PopularMovies'
import TopRatedMovies from './pages/TopRatedMovies'
import UpcomingMovies from './pages/UpcomingMovies'
import SearchedMovies from './pages/SearchedMovies'
import MovieDetails from './pages/MovieDetails'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Switch>
            <Route exact path="/" component={PopularMovies} />
            <Route exact path="/top-rated" component={TopRatedMovies} />
            <Route exact path="/upcoming" component={UpcomingMovies} />
            <Route exact path="/search" component={SearchedMovies} />
            <Route exact path="/movie/:id" component={MovieDetails} />
          </Switch>
        </main>
      </div>
    </Router>
  )
}

export default App
