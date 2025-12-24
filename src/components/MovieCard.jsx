import React from 'react'
import {Link} from 'react-router-dom'

const MovieCard = ({movie}) => {
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

const getImageSrc = () => {
  if (!movie.poster_path) return ''

  if (movie.poster_path.startsWith('http')) {
    return movie.poster_path
  }

  return `${IMAGE_BASE_URL}${movie.poster_path}`
}

  const imageSrc = getImageSrc()

  return (
    <div
      style={{
        backgroundColor: '#1a1a2e',
        borderRadius: '10px',
        overflow: 'hidden',
        transition: 'transform 0.3s',
        height: '100%',
        minHeight: '450px',
      }}
    >
      <img
        src={imageSrc}
        alt={movie.title || 'Movie'}
        style={{
          width: '100%',
          height: '300px',
          objectFit: 'cover',
          display: 'block',
          backgroundColor: imageSrc ? 'transparent' : '#222',
        }}
        onError={e => {
          e.target.style.backgroundColor = '#222'
        }}
      />
      <div style={{padding: '15px'}}>
        <h3
          style={{
            fontSize: '18px',
            marginBottom: '10px',
            color: 'white',
            minHeight: '54px',
          }}
        >
          {movie.title || 'Unknown Title'}
        </h3>

        <div
          style={{
            marginBottom: '15px',
            color: '#ffd700',
            fontWeight: 'bold',
            fontSize: '16px',
          }}
        >
          <p>{movie.vote_average}</p>
        </div>

        <Link
          to={`/movie/${movie.id}`}
          style={{
            display: 'block',
            width: '100%',
            padding: '12px',
            backgroundColor: '#e50914',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '16px',
            border: 'none',
            cursor: 'pointer',
          }}
          role="button"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default MovieCard
