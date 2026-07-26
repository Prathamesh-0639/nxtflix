# NxtFlix - Movie Streaming Application

A modern, responsive movie streaming application built with React and Vite. Browse movies, filter by genre, view detailed information, and manage a personalized watch later list.

## Features

- **User Authentication**: Secure login system with cookie-based session management
- **Movie Browsing**: Explore a curated collection of movies with detailed information
- **Genre Filtering**: Filter movies by genre (Action, Drama, Comedy, Thriller, etc.)
- **Movie Carousel**: Beautiful carousel showcasing featured movies
- **Movie Details**: View comprehensive information about each movie including rating, duration, and overview
- **Watch Later List**: Save movies to a personalized watch later list (persisted in localStorage)
- **Protected Routes**: Authenticated pages are protected and require login
- **Responsive Design**: Fully responsive UI that works across desktop, tablet, and mobile devices
- **404 Error Page**: Graceful handling of invalid routes

## Tech Stack

- **Frontend Framework**: React 19.2.7
- **Build Tool**: Vite 8.1.1
- **Routing**: React Router DOM 7.18.1
- **Session Management**: js-cookie 3.0.8
- **Code Quality**: ESLint
- **Module System**: ES Modules

## Project Structure

```
src/
├── api/                    # API endpoints for authentication
├── components/             # Reusable components
│   ├── Carousel/          # Movie carousel component
│   ├── GenreFilter/       # Genre filtering component
│   ├── Header/            # Navigation header
│   ├── Hero/              # Hero banner component
│   ├── MovieCard/         # Individual movie card
│   └── ProtectedRoute/    # Route protection HOC
├── context/               # Context API
│   └── WatchLaterContext/ # Watch later state management
├── data/                  # Static data
│   └── movies.js         # Movie database
├── pages/                 # Page components
    ├── Home/             # Home page with movies grid
    ├── Login/            # Login page
    ├── MovieDetails/     # Movie detail page
    ├── WatchLater/       # Watch later list page
    └── NotFound/         # 404 page
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download the project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Available Scripts

- **`npm run dev`**: Start the development server (HMR enabled)
- **`npm run build`**: Build the project for production
- **`npm run preview`**: Preview the production build locally
- **`npm run lint`**: Run ESLint to check code quality

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

## Usage

1. **Login**: Start by logging in through the login page
2. **Browse Movies**: View all available movies on the home page
3. **Filter by Genre**: Use the genre filter to narrow down movie selections
4. **View Details**: Click on any movie card to see detailed information
5. **Add to Watch Later**: Click the bookmark icon to add movies to your watch later list
6. **Access Watch Later**: Navigate to the watch later page to see all saved movies

## Data Storage

- **Watch Later List**: Stored in browser's localStorage under the key `nxtflix_watch_later`
- **Session Management**: Uses cookies to maintain user authentication state

## Routing

- `/login` - Login page
- `/` - Home page (protected)
- `/movies/:id` - Movie details page (protected)
- `/watch-later` - Watch later list page (protected)
- `/not-found` - 404 page
- `/*` - Catches all undefined routes and redirects to 404

## License

This project is part of an assessment.
