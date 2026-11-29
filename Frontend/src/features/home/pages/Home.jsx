import { useContext, useState } from 'react'
import FaceExpression from '../../expression/components/FaceExpression'
import Player from '../components/Player'
import UploadSong from '../components/UploadSong'
import { useSong } from '../hooks/useSong'
import { AuthContext } from '../../auth/auth.context'

const moods = [
  { name: 'happy', emoji: '☀️' },
  { name: 'sad', emoji: '🌧️' },
  { name: 'surprised', emoji: '✨' },
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    </span>
  )
}

const Home = () => {
  const { song, loading, handleGetSong, setSong } = useSong()
  const { user } = useContext(AuthContext)
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [error, setError] = useState('')

  async function selectMood(mood) {
    setError('')
    try {
      await handleGetSong({ mood })
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || 'Could not find a song for that mood. Please try again.')
    }
  }

  function handleUploaded(uploadedSong) {
    setSong(uploadedSong)
    setIsUploadOpen(false)
    setError('')
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Moodify home">
          <BrandMark />
          <span>moodify</span>
        </a>
        <div className="topbar-actions">
          <span className="user-chip">Listening as {user?.username || 'you'}</span>
          <button className="primary-button" type="button" onClick={() => setIsUploadOpen(true)}>
            + Upload a song
          </button>
        </div>
      </header>

      <section className="hero">
        <p className="eyebrow">Your mood, your soundtrack</p>
        <h1>Find the sound<br />of <span>how you feel.</span></h1>
        <p className="hero-copy">
          Check in with your mood and let Moodify find a song that fits the moment.
          Or add a favorite track to your collection.
        </p>
      </section>

      <div className="dashboard-grid">
        <section>
          <div className="panel mood-panel">
            <div className="section-heading">
              <div>
                <h2>Choose your mood</h2>
                <p className="section-caption">Pick one to find a matching track.</p>
              </div>
              <span className="scan-status">3 moods</span>
            </div>
            <div className="mood-row" aria-label="Choose a mood">
              {moods.map(({ name, emoji }) => (
                <button
                  className="mood-button"
                  key={name}
                  type="button"
                  disabled={loading}
                  onClick={() => selectMood(name)}
                >
                  <span className="mood-emoji" aria-hidden="true">{emoji}</span>
                  {loading ? 'Finding…' : name}
                </button>
              ))}
            </div>
            {error && <p className="feedback-message" role="alert">{error}</p>}
          </div>

          <section className="panel scan-panel">
            <div className="section-heading">
              <div>
                <h2>Let us read the room</h2>
                <p className="section-caption">Use your expression to pick a mood.</p>
              </div>
              <span className="scan-status">Camera mood scan</span>
            </div>
            <FaceExpression onClick={selectMood} />
          </section>
        </section>

        <section className="panel now-playing-panel" aria-label="Music player">
          <div className="now-playing-label">Now playing</div>
          <Player key={song?.url} />
        </section>
      </div>

      {isUploadOpen && (
        <UploadSong
          onClose={() => setIsUploadOpen(false)}
          onUploaded={handleUploaded}
        />
      )}
    </main>
  )
}

export default Home
