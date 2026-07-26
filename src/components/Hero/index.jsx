import movies from '../../data/movies'

import './index.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Discover your next favourite</h1>

          <p>
            Browse {movies.length}+ titles across every genre.
            Add to Watch Later and pick up anytime.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero