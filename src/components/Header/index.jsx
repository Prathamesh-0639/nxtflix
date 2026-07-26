import { Link, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import Cookies from 'js-cookie'

import { WatchLaterContext } from '../../context/WatchLaterContext'

import './index.css'

function Header() {
  const navigate = useNavigate()

  const { watchLater } = useContext(WatchLaterContext)

  const onLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="header">
      <Link to="/" className="logo">
        NXTFLIX
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/watch-later" className="watch-link">
          Watch Later

          {watchLater.length > 0 && (
            <span className="badge">
              {watchLater.length}
            </span>
          )}
        </Link>

        <button
          type="button"
          className="logout-btn"
          onClick={onLogout}
        >
          Logout
        </button>
      </nav>
    </header>
  )
}

export default Header