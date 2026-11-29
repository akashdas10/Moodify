import { useContext, useEffect, useRef, useState } from 'react'
import { SongContext } from '../song.context'

const playbackSpeeds = [0.75, 1, 1.25, 1.5]

function formatTime(time) {
  if (!Number.isFinite(time)) return '0:00'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function Player() {
  const { song } = useContext(SongContext)
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)
  const [playbackError, setPlaybackError] = useState('')

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const handleEnded = () => setIsPlaying(false)
    const handleError = () => {
      setIsPlaying(false)
      setPlaybackError('This track could not be played. Try another song.')
    }

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
    }
  }, [song?.url])

  async function togglePlay() {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      return
    }

    try {
      await audio.play()
      setPlaybackError('')
      setIsPlaying(true)
    } catch {
      setPlaybackError('Playback was blocked. Press play to try again.')
    }
  }

  function seekTo(value) {
    const audio = audioRef.current
    if (!audio || !duration) return
    const nextTime = (Number(value) / 100) * duration
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function skipBy(seconds) {
    const audio = audioRef.current
    if (!audio || !duration) return
    const nextTime = Math.min(Math.max(audio.currentTime + seconds, 0), duration)
    audio.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function changeSpeed(nextSpeed) {
    setSpeed(nextSpeed)
    if (audioRef.current) audioRef.current.playbackRate = nextSpeed
  }

  if (!song) {
    return <div className="empty-player">Choose a mood or upload a song to get started.</div>
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <>
      <audio ref={audioRef} src={song.url} preload="metadata" />
      <img className="player-art" src={song.posterUrl} alt={`${song.title} cover art`} />

      <div className="player-track">
        <div className="player-track-copy">
          <h2 title={song.title}>{song.title || 'Untitled track'}</h2>
          <p className="player-artist">{song.artist || 'Moodify library'}</p>
        </div>
        {song.mood && <span className="mood-tag">{song.mood}</span>}
      </div>

      <div className="progress-area">
        <input
          className="progress-input"
          type="range"
          min="0"
          max="100"
          step="0.1"
          value={progress}
          aria-label="Seek through song"
          onChange={(event) => seekTo(event.target.value)}
        />
        <div className="progress-labels">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-controls">
        <button
          className="round-button"
          type="button"
          title="Back 5 seconds"
          aria-label="Back 5 seconds"
          onClick={() => skipBy(-5)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 10a8 8 0 1 1 0 4" />
            <path d="M4 4v6h6M12 8v8m0 0-2-2m2 2 2-2" />
          </svg>
        </button>
        <button
          className="round-button play-button"
          type="button"
          onClick={togglePlay}
          title={isPlaying ? 'Pause' : 'Play'}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zm6 0h4v14h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 12 7-12 7z" /></svg>
          )}
        </button>
        <button
          className="round-button"
          type="button"
          title="Forward 5 seconds"
          aria-label="Forward 5 seconds"
          onClick={() => skipBy(5)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M20 10a8 8 0 1 0 0 4" />
            <path d="M20 4v6h-6m-2-2v8m0 0-2-2m2 2 2-2" />
          </svg>
        </button>
      </div>

      <div className="speed-row" aria-label="Playback speed">
        <span className="speed-label">Speed</span>
        {playbackSpeeds.map((speedOption) => (
          <button
            className={`speed-button${speed === speedOption ? ' active' : ''}`}
            key={speedOption}
            type="button"
            aria-pressed={speed === speedOption}
            onClick={() => changeSpeed(speedOption)}
          >
            {speedOption}x
          </button>
        ))}
      </div>
      {playbackError && <p className="feedback-message" role="alert">{playbackError}</p>}
    </>
  )
}

export default Player
