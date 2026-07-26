import { Link } from 'react-router-dom'

import './index.css'

function MovieCard({ movie }) {
  const {
    id,
    title,
    poster,
    genre,
    year,
    duration,
    rating,
  } = movie

  return (
    <Link to={`/movies/${id}`} className="movie-card">
      <div className="poster-container">
        <img
          src={poster}
          alt={title}
          className="movie-poster"
        />

        <div className="play-overlay">
          <span className="play-icon">▶</span>
        </div>

        <span className="rating-badge">
          ⭐ {rating}
        </span>
      </div>

      <div className="movie-info">
        <h3>{title}</h3>

        <p>{genre}</p>

        <div className="movie-meta">
          <span>{year}</span>
          <span>{duration}</span>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard