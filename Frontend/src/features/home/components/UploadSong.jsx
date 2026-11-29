import { useState } from 'react'
import { uploadSong } from '../service/song.api'

function UploadSong({ onClose, onUploaded }) {
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [mood, setMood] = useState('happy')
  const [songFile, setSongFile] = useState(null)
  const [posterFile, setPosterFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (!songFile) {
      setError('Choose an MP3 file to upload.')
      return
    }

    const formData = new FormData()
    formData.append('song', songFile)
    formData.append('title', title.trim())
    formData.append('artist', artist.trim())
    formData.append('mood', mood)
    if (posterFile) formData.append('poster', posterFile)

    setLoading(true)
    setError('')
    try {
      const data = await uploadSong(formData)
      onUploaded(data.song)
    } catch (uploadError) {
      setError(uploadError.response?.data?.message || 'Upload failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="upload-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onClose()
      }}
    >
      <section
        className="upload-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-title"
      >
        <div className="upload-header">
          <div>
            <p className="eyebrow">Add to your soundtrack</p>
            <h2 id="upload-title">Upload a song</h2>
          </div>
          <button
            className="close-button"
            type="button"
            aria-label="Close upload dialog"
            disabled={loading}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form className="upload-form" onSubmit={handleSubmit}>
          <label className="upload-field">
            Song file
            <input
              type="file"
              accept=".mp3,audio/mpeg"
              required
              onChange={(event) => setSongFile(event.target.files?.[0] || null)}
            />
            <span className="field-hint">MP3 audio only, up to 25 MB.</span>
          </label>

          <label className="upload-field">
            Song title
            <input
              type="text"
              value={title}
              maxLength={120}
              placeholder="e.g. Golden Hour"
              required
              onChange={(event) => setTitle(event.target.value)}
            />
          </label>

          <label className="upload-field">
            Artist
            <input
              type="text"
              value={artist}
              maxLength={100}
              placeholder="Artist name (optional)"
              onChange={(event) => setArtist(event.target.value)}
            />
          </label>

          <label className="upload-field">
            Mood
            <select value={mood} onChange={(event) => setMood(event.target.value)}>
              <option value="happy">Happy</option>
              <option value="sad">Sad</option>
              <option value="surprised">Surprised</option>
            </select>
          </label>

          <label className="upload-field">
            Cover art
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => setPosterFile(event.target.files?.[0] || null)}
            />
            <span className="field-hint">Optional. We’ll use the MP3’s embedded artwork or a Moodify cover if omitted.</span>
          </label>

          {error && <p className="feedback-message" role="alert">{error}</p>}

          <div className="form-actions">
            <button className="quiet-button" type="button" disabled={loading} onClick={onClose}>
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? 'Uploading…' : 'Upload song'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default UploadSong
