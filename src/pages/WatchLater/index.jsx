import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'

import Header from '../../components/Header'
import MovieCard from '../../components/MovieCard'
import { WatchLaterContext } from '../../context/WatchLaterContext'

import './index.css'

function WatchLater() {
  const navigate = useNavigate()

  const { watchLater } = useContext(WatchLaterContext)

  if (watchLater.length === 0) {
    return (
      <>
        <Header />

        <div className="watch-empty">
          <h1>Your Watch Later list is empty</h1>

          <p>
            Save your favourite movies and watch them later.
          </p>

          <button
            type="button"
            className="browse-btn"
            onClick={() => navigate('/')}
          >
            Browse Movies
          </button>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />

      <div className="watch-page">
        <h1>Watch Later</h1>

        <div className="watch-grid">
          {watchLater.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default WatchLater