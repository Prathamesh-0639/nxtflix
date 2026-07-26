import { Link } from 'react-router-dom'

import './index.css'

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>

        <h2>Page Not Found</h2>

        <p>
          The page you are looking for does not exist or has been
          moved.
        </p>

        <Link to="/" className="home-btn">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound