import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function PublicFeedback() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('bug')
  const [submitterName, setSubmitterName] = useState('')
  const [submitterEmail, setSubmitterEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/reports/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, category, submitterName, submitterEmail }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Submission failed')
        setLoading(false)
        return
      }

      navigate(`/track/${data.tracking_token}`)
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base font-sans px-4">
      <div className="font-mono text-xl font-semibold text-text-primary mb-8 tracking-tight">
        echoboard
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface p-8 rounded-lg w-full max-w-md flex flex-col gap-4 border border-hairline"
      >
        <h1 className="font-display text-2xl font-semibold text-text-primary mb-2">
          Submit feedback
        </h1>

        {error && (
          <p className="text-status-duplicate text-sm">{error}</p>
        )}

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal resize-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        >
          <option value="bug">Bug</option>
          <option value="feature_request">Feature request</option>
          <option value="question">Question</option>
          <option value="other">Other</option>
        </select>
        <input
          type="text"
          placeholder="Your name (optional)"
          value={submitterName}
          onChange={(e) => setSubmitterName(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
        <input
          type="email"
          placeholder="Your email (optional)"
          value={submitterEmail}
          onChange={(e) => setSubmitterEmail(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-signal text-base font-medium text-sm p-2.5 rounded mt-2 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}

export default PublicFeedback