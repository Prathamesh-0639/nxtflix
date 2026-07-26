import { Link } from 'react-router-dom'

import './index.css'

function Carousel({
  title,
  movies,
  direction = 'left',
}) {
  return (
    <section className="carousel-section">
      <h2>{title}</h2>

      <div
        className={`carousel-track ${direction === 'right' ? 'reverse' : ''
          }`}
      >
        {[...movies, ...movies].map((movie, index) => (
          <Link
            key={`${movie.id}-${index}`}
            to={`/movies/${movie.id}`}
            className="carousel-item"
          >
            <img
              src={movie.poster}
              alt={movie.title}
            />

            <div className="carousel-overlay">
              <h4>{movie.title}</h4>

              <p>
                {movie.genre} • {movie.rating}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Carousel