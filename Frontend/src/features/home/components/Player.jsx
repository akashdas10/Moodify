import React, { useContext, useEffect, useRef, useState } from 'react'
import { SongContext } from '../song.context'

const Player = () => {
  const { song } = useContext(SongContext)
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [speed, setSpeed] = useState(1)

  // Handle play/pause
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  // Handle forward 5 seconds
  const handleForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 5, duration)
    }
  }

  // Handle backward 5 seconds
  const handleBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 5, 0)
    }
  }

  // Handle speed change
  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed)
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed
    }
  }

  // Handle progress bar change
  const handleProgressChange = (e) => {
    const newTime = (e.target.value / 100) * duration
    if (audioRef.current) {
      audioRef.current.currentTime = newTime
    }
    setCurrentTime(newTime)
  }

  // Update current time
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', () => setIsPlaying(false))

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', () => setIsPlaying(false))
    }
  }, [])

  // Format time in mm:ss
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0

  if (!song) {
    return (
      <div className="flex items-center w-full p-3 bg-linear-to-br from-slate-900 to-slate-800 rounded-xl shadow-2xl gap-4">
        <div className="text-slate-400">Loading song...</div>
      </div>
    )
  }

  return (
    <div className="flex items-center w-full p-3 bg-linear-to-br from-slate-900 to-slate-800 rounded-xl shadow-2xl gap-4">
      {/* Hidden audio element */}
      <audio ref={audioRef} src={song?.url} />

      {/* Song Poster */}
      <div className="shrink-0">
        <img
          src={song?.posterUrl}
          alt={song?.title}
          className="w-20 h-20 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Center Section - Title and Progress */}
      <div className="flex-1 flex flex-col gap-1">
        {/* Song Title */}
        <h2 className="text-sm font-bold text-white line-clamp-1">
          {song?.title}
        </h2>

        {/* Mood Badge */}
        {song?.mood && (
          <div className="flex items-center gap-1">
            {/* <span className="text-xs text-slate-400">Mood:</span> */}
            <span className="px-2 py-0.5 bg-linear-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold rounded-full capitalize">
              {song.mood}
            </span>
          </div>
        )}

        {/* Progress Bar */}
        <input
          type="range"
          min="0"
          max="100"
          value={progressPercentage}
          onChange={handleProgressChange}
          className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
        />

        {/* Time Display */}
        <div className="flex justify-between text-xs text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-2">
        {/* Backward 5 seconds */}
        <button
          onClick={handleBackward}
          className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors"
          title="-5s"
        >
          <svg
            className="w-3 h-3 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9H11V7h-2v6h6.5v-2z" />
          </svg>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="p-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors shadow-lg"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Forward 5 seconds */}
        <button
          onClick={handleForward}
          className="p-1.5 bg-slate-700 hover:bg-slate-600 rounded-full transition-colors"
          title="+5s"
        >
          <svg
            className="w-3 h-3 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9H11V7h-2v6h6.5v-2z" />
          </svg>
        </button>
      </div>

      {/* Speed Control */}
      <div className="shrink-0 flex items-center gap-0.5">
        <span className="text-xs text-slate-300 whitespace-nowrap">{speed}x</span>
        <div className="flex gap-0.5">
          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speedOption) => (
            <button
              key={speedOption}
              onClick={() => handleSpeedChange(speedOption)}
              className={`px-1.5 py-0.5 rounded text-xs font-medium transition-colors ${
                speed === speedOption
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
              title={`${speedOption}x`}
            >
              {speedOption}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Player
