import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'

import { signIn } from '../../api/auth'

import './index.css'

function Login() {
  const navigate = useNavigate()

  const jwtToken = Cookies.get('jwt_token')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async event => {
    event.preventDefault()

    setLoading(true)
    setError('')

    try {
      const data = await signIn(email, password)

      const token =
        data.jwt_token ||
        data.token ||
        data.jwtToken ||
        data?.data?.token

      Cookies.set('jwt_token', token, {
        expires: 7,
      })

      navigate('/')
    } catch (err) {
      setError(err.message)
    }

    setLoading(false)
  }

  return (
    <div className="login-page">
      <div className="brand-section">
        <h1>NXTFLIX</h1>

        <p>
          Unlimited movies, shows and more.
          <br />
          Watch anywhere.
          Cancel anytime.
        </p>
      </div>

      <div className="form-section">
        <form className="login-card" onSubmit={onSubmit}>
          <h1>Sign In</h1>
          {error !== '' && (
            <div className="error-message">
              {error}
            </div>
          )}

          <label htmlFor="email">EMAIL</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">PASSWORD</label>

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />



          <button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login