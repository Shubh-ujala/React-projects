import { useEffect, useState } from 'react'
import './styles.css'

function App() {
  const [cat, setCat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCat = async () => {
    setLoading(true)
    setError(null)
    try {
      const resp = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random')
      if (!resp.ok) throw new Error('Network error')
      const obj = await resp.json()
      setCat(obj.data || null)
    } catch (err) {
      console.error(err)
      setError(err.message || 'Failed to load cat')
      setCat(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCat() }, [])

  const imageUrl = cat && (cat.image || cat.url || cat.photo || cat.picture || cat.imageUrl || cat.img)
  const title = cat && (cat.name || cat.title || cat.breed || 'Cat')

  return (
    <div className="cat-root">
      <div className="cat-center">
        <div className="cat-card">
          {loading ? (
            <div className="loader">Loading…</div>
          ) : error ? (
            <div className="error">{error}</div>
          ) : (
            <>
              <div className="cat-media">
                {imageUrl ? (
                  <img src={imageUrl} alt={title} className="cat-image large" />
                ) : (
                  <div className="cat-image placeholder large" />
                )}
              </div>

              <div className="cat-info">
                <div className="cat-name">{title}</div>
              </div>

              <div className="cat-actions">
                <button className="btn" onClick={fetchCat} aria-label="Fetch new cat">Refresh</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
