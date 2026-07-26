import { useState } from 'react'

import Header from '../../components/Header'
import Hero from '../../components/Hero'
import Carousel from '../../components/Carousel'
import GenreFilter from '../../components/GenreFilter'
import MovieCard from '../../components/MovieCard'

import movies, { GENRES } from '../../data/movies'

import './index.css'

function Home() {
  const [selectedGenre, setSelectedGenre] = useState('All')

  const trendingMovies = [...movies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 16)

  const freshMovies = movies
    .filter(movie => movie.year >= 2015)
    .slice(0, 16)

  const filteredMovies =
    selectedGenre === 'All'
      ? movies
      : movies.filter(movie => movie.genre === selectedGenre)

  return (
    <>
      <Header />

      <Hero />

      <div className="home-container">
        <Carousel
          title="Trending Now"
          movies={trendingMovies}
          direction="left"
        />

        <Carousel
          title="Fresh Releases"
          movies={freshMovies}
          direction="right"
        />

        <div className="genre-filter-container">
          <GenreFilter
            genres={GENRES}
            selectedGenre={selectedGenre}
            onChangeGenre={setSelectedGenre}
          />
        </div>

        {filteredMovies.length === 0 ? (
          <div className="empty-state">
            <h2>No movies found</h2>
            <p>Try selecting another genre.</p>
          </div>
        ) : (
          <div className="movies-grid">
            {filteredMovies.map(movie => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Home