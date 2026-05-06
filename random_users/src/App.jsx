import { useEffect, useState } from 'react'
import UserCard from './UserCard'
import './styles.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getUsers = async () => {
      try {
        const res = await fetch('https://randomuser.me/api/?results=12&nat=us')
        if (!res.ok) throw new Error('Network response was not ok')
        const data = await res.json()
        setUsers(data.results || [])
      } catch (err) {
        setError(err.message || 'Failed to load users')
      } finally {
        setLoading(false)
      }
    }

    getUsers()
  }, [])

  return (
    <div className="app-root">
      <header>
        <h1>Users of this application</h1>
      </header>

      {loading && <p className="muted">Loading users…</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <section className="user-grid">
          {users.map((user, idx) => (
            <UserCard key={idx} user={user} />
          ))}
        </section>
      )}
    </div>
  
)
}

export default App
