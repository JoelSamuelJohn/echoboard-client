import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { connectTrackingSocket, disconnectSocket } from '../utils/socket'

const STATUS_STYLES = {
  new: { label: 'new', text: 'text-status-new', bg: 'bg-status-new-bg' },
  in_review: { label: 'in review', text: 'text-status-inreview', bg: 'bg-status-inreview-bg' },
  in_progress: { label: 'in progress', text: 'text-status-inprogress', bg: 'bg-status-inprogress-bg' },
  resolved: { label: 'resolved', text: 'text-status-resolved', bg: 'bg-status-resolved-bg' },
  closed: { label: 'closed', text: 'text-status-closed', bg: 'bg-status-closed-bg' },
  duplicate: { label: 'duplicate', text: 'text-status-duplicate', bg: 'bg-status-duplicate-bg' },
}

function TrackReport() {
  const { tracking_token } = useParams()

  const [report, setReport] = useState(null)
  const [replies, setReplies] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/reports/track/${tracking_token}`)
        const data = await res.json()

        if (!res.ok) {
          setError(data.error || 'Report not found')
          setLoading(false)
          return
        }

        setReport(data)
        setLoading(false)
      } catch (err) {
        setError('Something went wrong. Please try again.')
        setLoading(false)
      }
    }

    const fetchReplies = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/reports/track/${tracking_token}/replies`)
        if (!res.ok) return

        const data = await res.json()
        setReplies(data)
      } catch (err) {
        // silent fail is fine here - replies are secondary to the report itself
      }
    }

    fetchReport()
    fetchReplies()
  }, [tracking_token])

  useEffect(() => {
    const socket = connectTrackingSocket(tracking_token)

    socket.on('report-status-updated', (updatedReport) => {
      setReport(updatedReport)
    })

    return () => {
      disconnectSocket()
    }
  }, [tracking_token])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-text-primary font-sans">
        Loading...
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-status-duplicate font-sans">
        {error}
      </div>
    )
  }

  const statusStyle = STATUS_STYLES[report.status] || STATUS_STYLES.closed

  return (
    <div className="min-h-screen bg-base text-text-primary font-sans p-8 flex flex-col items-center">
      <div className="font-mono text-xl font-semibold text-text-primary mb-8 tracking-tight">
        echoboard
      </div>

      <div className="bg-surface p-8 rounded-lg w-full max-w-lg border border-hairline">
        <div className="bg-status-new-bg border border-status-new text-status-new text-sm p-3 rounded mb-6">
          Bookmark this page or save this link — it's the only way to check your report status later.
        </div>

        <h1 className="font-display text-2xl font-semibold text-text-primary mb-2">
          {report.title}
        </h1>
        <p className="text-text-muted mb-4">{report.description}</p>

        <div className="flex items-center gap-3 text-sm mb-6 flex-wrap">
          <span className="bg-base border border-hairline text-text-primary px-3 py-1 rounded font-mono text-xs">
            {report.category}
          </span>
          <span className={`font-mono text-xs font-medium px-2.5 py-1 rounded ${statusStyle.bg} ${statusStyle.text}`}>
            {statusStyle.label}
          </span>
          <span className="flex items-center gap-1.5 text-text-muted font-mono text-xs ml-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block animate-pulse" />
            live
          </span>
        </div>

        <h2 className="text-lg font-semibold mb-3 text-text-primary">Replies</h2>
        {replies.length === 0 && (
          <p className="text-text-muted text-sm">No replies yet.</p>
        )}
        <ul className="flex flex-col gap-2">
          {replies.map((reply) => (
            <li key={reply.id} className="bg-base border border-hairline p-3 rounded text-sm text-text-primary">
              {reply.content}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TrackReport