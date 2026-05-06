import { useEffect, useState } from 'react'

const API_BASE = '/api/v1/users'

const initialLoginForm = {
  username: '',
  password: '',
}

const initialRegisterForm = {
  username: '',
  email: '',
  password: '',
  role: 'ADMIN',
}

function getMessage(payload, fallback) {
  if (!payload) {
    return fallback
  }

  if (typeof payload.message === 'string' && payload.message.trim()) {
    return payload.message
  }

  if (typeof payload?.data?.message === 'string' && payload.data.message.trim()) {
    return payload.data.message
  }

  if (typeof payload?.error === 'string' && payload.error.trim()) {
    return payload.error
  }

  return fallback
}

function extractUser(payload) {
  return payload?.data?.user ?? payload?.data ?? payload?.user ?? null
}

function App() {
  const [mode, setMode] = useState('login')
  const [loginForm, setLoginForm] = useState(initialLoginForm)
  const [registerForm, setRegisterForm] = useState(initialRegisterForm)
  const [currentUser, setCurrentUser] = useState(null)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState({ auth: false, user: true })

  const setFeedback = (type, message) => {
    setStatus({ type, message })
  }

  const fetchCurrentUser = async ({ silent = false } = {}) => {
    setLoading((previous) => ({ ...previous, user: true }))

    try {
      const response = await fetch(`${API_BASE}/current-user`, {
        method: 'GET',
        credentials: 'include',
      })
      const payload = await response.json()

      if (!response.ok) {
        setCurrentUser(null)
        if (silent && (response.status === 401 || response.status === 403)) {
          return
        }
        throw new Error(getMessage(payload, 'No active session found.'))
      }

      setCurrentUser(extractUser(payload))
    } catch (error) {
      setCurrentUser(null)

      if (!silent) {
        setFeedback('error', error.message || 'Unable to load current user.')
      }
    } finally {
      setLoading((previous) => ({ ...previous, user: false }))
    }
  }

  useEffect(() => {
    fetchCurrentUser({ silent: true })
  }, [])

  const handleLoginChange = (event) => {
    const { name, value } = event.target
    setLoginForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleRegisterChange = (event) => {
    const { name, value } = event.target
    setRegisterForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleLoginSubmit = async (event) => {
    event.preventDefault()
    setLoading((previous) => ({ ...previous, auth: true }))
    setFeedback('', '')

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginForm),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(getMessage(payload, 'Login failed.'))
      }

      const loggedInUser = extractUser(payload)

      setFeedback('success', getMessage(payload, 'You are now signed in.'))
      setLoginForm(initialLoginForm)
      if (loggedInUser) {
        setCurrentUser(loggedInUser)
      } else {
        await fetchCurrentUser({ silent: true })
      }
      setMode('login')
    } catch (error) {
      setFeedback('error', error.message || 'Login failed.')
    } finally {
      setLoading((previous) => ({ ...previous, auth: false }))
    }
  }

  const handleRegisterSubmit = async (event) => {
    event.preventDefault()
    setLoading((previous) => ({ ...previous, auth: true }))
    setFeedback('', '')

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerForm),
      })

      const payload = await response.json()

      if (!response.ok) {
        throw new Error(getMessage(payload, 'Registration failed.'))
      }

      setFeedback('success', getMessage(payload, 'Account created successfully.'))
      setRegisterForm(initialRegisterForm)
      setMode('login')
    } catch (error) {
      setFeedback('error', error.message || 'Registration failed.')
    } finally {
      setLoading((previous) => ({ ...previous, auth: false }))
    }
  }

  const handleLogout = async () => {
    setLoading((previous) => ({ ...previous, auth: true }))
    setFeedback('', '')

    try {
      const response = await fetch(`${API_BASE}/logout`, {
        method: 'POST',
        credentials: 'include',
      })
      const payload = await response.json()

      if (!response.ok) {
        throw new Error(getMessage(payload, 'Logout failed.'))
      }

      setCurrentUser(null)
      setFeedback('success', getMessage(payload, 'You have been logged out.'))
    } catch (error) {
      setFeedback('error', error.message || 'Logout failed.')
    } finally {
      setLoading((previous) => ({ ...previous, auth: false }))
    }
  }

  const isAuthenticated = Boolean(currentUser)

  return (
    <main className="auth-app">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">FreeAPI Authentication Module</p>
          <h1>Session-based auth flow built with React.</h1>
          <p className="hero-text">
            Register a new account, log in with cookies, inspect the current user, and
            log out from a single polished frontend.
          </p>

          <div className="hero-points">
            <span>Register</span>
            <span>Login</span>
            <span>Current user</span>
            <span>Logout</span>
          </div>
        </div>

        <div className="status-panel">
          <div className={`status-badge ${isAuthenticated ? 'online' : 'idle'}`}>
            {loading.user ? 'Checking session...' : isAuthenticated ? 'Authenticated' : 'Signed out'}
          </div>

          <div className="status-message" aria-live="polite">
            {status.message ? (
              <p className={status.type === 'error' ? 'message error' : 'message success'}>
                {status.message}
              </p>
            ) : (
              <p className="message neutral">Use the forms below to start or restore a session.</p>
            )}
          </div>
        </div>
      </section>

      <section className="content-grid">
        <div className="panel auth-panel">
          <div className="tab-switcher" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              className={mode === 'login' ? 'tab active' : 'tab'}
              onClick={() => setMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === 'register' ? 'tab active' : 'tab'}
              onClick={() => setMode('register')}
            >
              Register
            </button>
          </div>

          {mode === 'login' ? (
            <form className="form" onSubmit={handleLoginSubmit}>
              <label>
                Username
                <input
                  name="username"
                  type="text"
                  value={loginForm.username}
                  onChange={handleLoginChange}
                  placeholder="doejohn"
                  required
                />
              </label>

              <label>
                Password
                <input
                  name="password"
                  type="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  placeholder="test@123"
                  required
                />
              </label>

              <button className="primary-button" type="submit" disabled={loading.auth}>
                {loading.auth ? 'Signing in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form className="form" onSubmit={handleRegisterSubmit}>
              <label>
                Username
                <input
                  name="username"
                  type="text"
                  value={registerForm.username}
                  onChange={handleRegisterChange}
                  placeholder="doejohn"
                  required
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={registerForm.email}
                  onChange={handleRegisterChange}
                  placeholder="user.email@domain.com"
                  required
                />
              </label>

              <label>
                Password
                <input
                  name="password"
                  type="password"
                  value={registerForm.password}
                  onChange={handleRegisterChange}
                  placeholder="test@123"
                  required
                />
              </label>

              <label>
                Role
                <select name="role" value={registerForm.role} onChange={handleRegisterChange}>
                  <option value="ADMIN">ADMIN</option>
                  <option value="USER">USER</option>
                </select>
              </label>

              <button className="primary-button" type="submit" disabled={loading.auth}>
                {loading.auth ? 'Creating account...' : 'Register'}
              </button>
            </form>
          )}
        </div>

        <aside className="panel profile-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Current User</p>
              <h2>Session profile</h2>
            </div>
            {isAuthenticated ? (
              <button className="secondary-button" type="button" onClick={handleLogout} disabled={loading.auth}>
                {loading.auth ? 'Logging out...' : 'Logout'}
              </button>
            ) : null}
          </div>

          {loading.user ? (
            <div className="empty-state">Loading current session...</div>
          ) : isAuthenticated ? (
            <div className="profile-card">
              <div className="avatar">{String(currentUser?.username || currentUser?.email || '?').charAt(0).toUpperCase()}</div>
              <div className="profile-fields">
                <div>
                  <span>Username</span>
                  <strong>{currentUser?.username ?? 'Unknown'}</strong>
                </div>
                <div>
                  <span>Email</span>
                  <strong>{currentUser?.email ?? 'Not available'}</strong>
                </div>
                <div>
                  <span>Role</span>
                  <strong>{currentUser?.role ?? 'Not available'}</strong>
                </div>
                <div>
                  <span>ID</span>
                  <strong className="wrap-id">{currentUser?._id ?? currentUser?.id ?? 'Not available'}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              No active session yet. Register or log in to load the current user profile.
            </div>
          )}
        </aside>
      </section>
    </main>
  )
}

export default App
