import { useEffect, useState } from 'react'
import './styles.css'

function App() {
  const [meal, setMeal] = useState(null)
  const [leading, setLoading] = useState(true)

  useEffect(() => {
    const getMeal = async () => {
      try {
        const res = await fetch('https://api.freeapi.app/api/v1/public/meals')
        const obj = await res.json()
        setMeal(obj.data.data)
      } catch (err) {
        console.log(err)
      } finally {
        setLoading(false)
      }
    }
    getMeal()
  }, [])

  return (
    <div className="meals-root">
      <header className="meals-header">
        <h1>Meals</h1>
        <p className="subtitle">Browse simple meal cards — minimal, clear layout</p>
      </header>

      {leading && <div className="muted">Loading meals…</div>}

      {meal && (
        <section className="meals-grid">
          {meal.map((m, idx) => (
            <article className="meal-card" key={m.idMeal || idx}>
              {m.strMealThumb ? (
                <img className="meal-thumb" src={m.strMealThumb} alt={m.strMeal} />
              ) : (
                <div className="meal-thumb placeholder" />
              )}

              <div className="meal-body">
                <div className="meal-title">{m.strMeal}</div>
                <div className="meal-meta">{m.strCategory || m.strArea}</div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  )
}

export default App
