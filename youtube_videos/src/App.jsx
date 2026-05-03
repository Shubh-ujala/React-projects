import { useEffect, useState } from 'react'
import './styles.css'

function App() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos')
        if (!response.ok) throw new Error('Failed to load videos')

        const result = await response.json()
        const data = result?.data?.data
        const normalizedVideos = Array.isArray(data) ? data : data ? [data] : []

        setVideos(normalizedVideos)
      } catch (err) {
        console.error(err)
        setError(err.message || 'Something went wrong')
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  return (
    <main className="videos-page">
      <section className="videos-shell">
        <header className="videos-header">
          <p className="eyebrow">YouTube Videos</p>
          <h1>Browse videos in a simple, focused layout</h1>
          <p className="subtitle">
            A dark interface with compact cards, clear metadata, and easy scanning.
          </p>
        </header>

        {loading && <p className="state muted">Loading videos...</p>}
        {error && <p className="state error">{error}</p>}

        {!loading && !error && (
          <div className="videos-grid">
            {videos.map((video, idx) => {
              const details = video.items || video.snippet || video
              const title = details?.snippet?.title || details?.title || 'Untitled video'
              const thumbnail =
                details?.snippet?.thumbnails?.medium?.url ||
                details?.snippet?.thumbnails?.high?.url ||
                details?.snippet?.thumbnails?.default?.url ||
                details?.thumbnail?.url ||
                details?.thumbnailUrl ||
                ''
              const channel = details?.snippet?.channelTitle || details?.channel || details?.creator || 'Unknown channel'
              const duration = details?.contentDetails?.duration || details?.duration || ''
              const videoId = details?.id || video.id || idx
              const description = details?.snippet?.description || details?.description || ''

              return (
                <article className="video-card" key={videoId}>
                  <div className="video-thumb-wrap">
                    {thumbnail ? (
                      <img className="video-thumb" src={thumbnail} alt={title} />
                    ) : (
                      <div className="video-thumb placeholder" />
                    )}
                    {duration && <span className="video-duration">{duration}</span>}
                  </div>

                  <div className="video-info">
                    <h2 className="video-title">{title}</h2>
                    <p className="video-meta">{channel}</p>
                    {description && <p className="video-desc">{description}</p>}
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
