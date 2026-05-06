import { useEffect, useState } from 'react'
import './styles.css'

function App() {
  const [quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/quotes')
        if (!response.ok) throw new Error('Failed to load quotes')

        const result = await response.json()
        const data = result?.data?.data

        const normalizedQuotes = Array.isArray(data) ? data : data ? [data] : []
        setQuotes(normalizedQuotes)
      } catch (err) {
        console.error(err)
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    fetchQuotes()
  }, [])

  return (
    <main className="quotes-page">
      <section className="quotes-shell">
        <header className="quotes-header">
          <p className="eyebrow">Daily Quotes</p>
          <h1>Browse thoughtful quotes in a simple layout</h1>
          <p className="subtitle">
            A dark, minimal interface that keeps each quote easy to read and scan.
          </p>
        </header>

        {loading && <p className="state muted">Loading quotes...</p>}
        {error && <p className="state error">{error}</p>}

        {!loading && !error && (
          <div className="quotes-grid">
            {quotes.map((quote, idx) => {
              const text = quote.content || quote.quote || quote.text || 'No quote text found.'
              const author = quote.author || quote.name || 'Unknown author'

              return (
                <article className="quote-card" key={quote.id || idx}>
                  <span className="quote-mark">“</span>
                  <p className="quote-text">{text}</p>
                  <div className="quote-footer">
                    <span className="quote-author">{author}</span>
                    <span className="quote-index">#{idx + 1}</span>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
