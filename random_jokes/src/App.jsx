import { useEffect, useState } from 'react'
import './styles.css'

function App() {
  const [jokes, setJokes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const getJoke = async () => {
      try {
        const res = await fetch('https://api.freeapi.app/api/v1/public/randomjokes')
        if (!res.ok) throw new Error('Failed to load jokes')
        const obj = await res.json()
        setJokes(obj?.data?.data || [])
      } catch (err) {
        console.error(err)
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    getJoke()
  }, [])

  return (
    <main className="jokes-page">
      <section className="jokes-shell">
        <header className="jokes-header">
          <p className="eyebrow">Random Jokes</p>
          <h1>Quick laughs, easy to browse</h1>
          <p className="subtitle">
            Clean cards, a simple layout, and a dark theme that keeps the focus on the joke.
          </p>
        </header>

        {loading && <p className="state muted">Loading jokes...</p>}
        {error && <p className="state error">{error}</p>}

        {!loading && !error && (
          <div className="jokes-grid">
            {jokes.map((joke, idx) => (
              <article className="joke-card" key={joke.id || idx}>
                <span className="joke-badge">{idx + 1}</span>
                <p className="joke-text">{joke.content || joke.joke || joke.text || 'No joke text found.'}</p>
                <div className="joke-footer">
                  <span className="joke-label">Joke</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
