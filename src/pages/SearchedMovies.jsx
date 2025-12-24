import React, {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import {searchMoviesURL, API_KEY} from '../api/tmdb'

const SearchedMovies = () => {
  const [movies, setMovies] = useState([])
  const [query, setQuery] = useState('')

  const location = useLocation()
  const styles = {
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '20px',
      margin: '20px 0',
    },
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const searchQuery = params.get('query') || ''
    setQuery(searchQuery)

    if (searchQuery) {
      const url = `${searchMoviesURL}?api_key=${API_KEY}&language=en-US&query=${searchQuery}&page=1`

      fetch(url)
        .then(res => res.json())
        .then(data => {
          setMovies(data.results || [])
        })
        .catch(() => {
          setMovies([])
        })
    } else {
      setMovies([])
    }
  }, [location.search])

  return (
    <div>
      <h2>Search Results</h2>

      {query && <p>Search results for: "{query}"</p>}

      <div style={styles.grid}>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {movies.length === 0 && query && <p>No movies found for "{query}"</p>}
    </div>
  )
}

export default SearchedMovies
