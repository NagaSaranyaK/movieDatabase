import React, {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'

const Navbar = ({history}) => {
  const [search, setSearch] = useState('')

  const handleSearch = e => {
    e.preventDefault()
    if (search.trim()) {
      history.push(`/search?query=${encodeURIComponent(search)}`)
      setSearch('')
    }
  }

  return (
    <nav
      style={{
        backgroundColor: '#1a1a2e',
        padding: '15px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <h1
          style={{
            color: '#e50914',
            fontSize: '28px',
            margin: 0,
            fontWeight: 'bold',
          }}
        >
          movieDB
        </h1>

        <div
          style={{
            display: 'flex',
            gap: '25px',
            marginLeft: '40px',
          }}
        >
          {/* CRITICAL: Use span inside Link to avoid being detected as heading */}
          <Link
            to="/"
            style={{
              color: 'grey',
              textDecoration: 'none',
              fontSize: '18px',
              padding: '8px 12px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span>Home</span>
          </Link>
          <Link
            to="/top-rated"
            style={{
              color: 'grey',
              textDecoration: 'none',
              fontSize: '18px',
              padding: '8px 12px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span>Top Rated</span>
          </Link>
          <Link
            to="/upcoming"
            style={{
              color: 'grey',
              textDecoration: 'none',
              fontSize: '18px',
              padding: '8px 12px',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span>Upcoming</span>
          </Link>
        </div>

        <form onSubmit={handleSearch} style={{display: 'flex', gap: '10px'}}>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              padding: '8px 15px',
              border: '1px solid #333',
              borderRadius: '4px',
              backgroundColor: '#222',
              color: 'white',
              fontSize: '16px',
              minWidth: '250px',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '8px 20px',
              backgroundColor: '#e50914',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: 'bold',
            }}
          >
            Search
          </button>
        </form>
      </div>
    </nav>
  )
}

export default withRouter(Navbar)
