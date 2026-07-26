import { useContext } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'

import Header from '../../components/Header'
import movies from '../../data/movies'
import { WatchLaterContext } from '../../context/WatchLaterContext'

import './index.css'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { toggleWatchLater, isInWatchLater } =
    useContext(WatchLaterContext)

  const movie = movies.find(item => String(item.id) === id)

  if (!movie) {
    return <Navigate to="/not-found" replace />
  }

  const saved = isInWatchLater(movie.id)

  return (
    <>
      <Header />

      <div className="details-page">
        <div className="backdrop-container">
          <img
            src={movie.backdrop}
            alt={movie.title}
            className="backdrop"
          />
        </div>

        <div className="details-card">
          <img
            src={movie.poster}
            alt={movie.title}
            className="poster"
          />

          <div className="details-content">
            <h1>{movie.title}</h1>

            <div className="info-row">
              <span>⭐ {movie.rating}</span>
              <span>{movie.genre}</span>
              <span>{movie.year}</span>
              <span>{movie.duration}</span>
            </div>

            <p className="overview">
              {movie.overview}
            </p>

            <div className="button-group">
              <button
                className={`watch-btn ${saved ? 'added' : ''}`}
                onClick={() => toggleWatchLater(movie)}
              >
                {saved ? (
                  <>
                    ✓ Added to Watch Later
                  </>
                ) : (
                  <>
                    + Watch Later
                  </>
                )}
              </button>
              <button
                className="back-btn"
                onClick={() => navigate(-1)}
              >
                ← Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MovieDetails