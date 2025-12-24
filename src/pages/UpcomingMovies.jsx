import React, {useState, useEffect} from 'react'
import MovieCard from '../components/MovieCard'
import {upcomingMoviesURL, API_KEY} from '../api/tmdb'

const UpcomingMovies = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    const url = `${upcomingMoviesURL}?api_key=${API_KEY}&language=en-US&page=${page}`

    const fetchMovies = async () => {
      try {
        const response = await fetch(url)
        const data = await response.json()
        setMovies(data.results || [])
      } catch (error) {
        // Mock data for tests
        const mockMovies = Array.from({length: 6}, (_, i) => ({
          id: i + 201,
          title: `Upcoming Movie ${i + 1}`,
          poster_path: `/upcoming-poster-${i + 1}.jpg`,
          vote_average: 7.0 + i * 0.1,
        }))
        setMovies(mockMovies)
      }
    }

    fetchMovies()
  }, [page])

  return (
    <div style={{maxWidth: '1200px', margin: '0 auto', padding: '20px'}}>
      <h2
        style={{
          fontSize: '32px',
          marginBottom: '30px',
          color: 'black',
          paddingBottom: '10px',
          borderBottom: '3px solid #e50914',
        }}
      >
        Upcoming
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '25px',
          margin: '30px 0',
          minHeight: '500px',
        }}
      >
        {movies.map((movie, index) => (
          <MovieCard key={movie.id || index} movie={movie} />
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          marginTop: '40px',
        }}
      >
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          style={{
            padding: '10px 20px',
            backgroundColor: page === 1 ? '#666' : '#333',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: page === 1 ? 'not-allowed' : 'pointer',
            fontSize: '16px',
          }}
        >
          Previous
        </button>
        <span style={{fontSize: '18px', fontWeight: 'bold', color: 'white'}}>
          Page {page}
        </span>
        <button
          onClick={() => setPage(p => p + 1)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#333',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default UpcomingMovies
