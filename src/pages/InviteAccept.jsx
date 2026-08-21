import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'

function InviteAccept() {
  const { token } = useParams()
  const navigate = useNavigate()

  const [invite, setInvite] = useState(null)
  const [loadingInvite, setLoadingInvite] = useState(true)
  const [inviteError, setInviteError] = useState('')

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchInvite = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/invite/${token}`)
        const data = await res.json()

        if (!res.ok) {
          setInviteError(data.error || 'Invitation not found')
          setLoadingInvite(false)
          return
        }

        setInvite(data)
        setLoadingInvite(false)
      } catch (err) {
        setInviteError('Something went wrong. Please try again.')
        setLoadingInvite(false)
      }
    }

    fetchInvite()
  }, [token])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/invite/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to accept invitation')
        setLoading(false)
        return
      }

      localStorage.setItem('accessToken', data.accessToken)
      localStorage.setItem('refreshToken', data.refreshToken)
      localStorage.setItem('user', JSON.stringify(data.user))

      navigate('/dashboard')
    } catch (err) {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  if (loadingInvite) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-text-primary font-sans">
        Loading...
      </div>
    )
  }

  if (inviteError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base text-text-primary font-sans px-4">
        <div className="font-mono text-xl font-semibold mb-8 tracking-tight">echoboard</div>
        <div className="bg-surface border border-hairline rounded-lg p-8 max-w-sm text-center">
          <p className="text-status-duplicate text-sm mb-4">{inviteError}</p>
          <Link to="/login" className="text-signal hover:opacity-80 text-sm">
            Go to login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base font-sans px-4">
      <div className="font-mono text-xl font-semibold text-text-primary mb-8 tracking-tight">
        echoboard
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface p-8 rounded-lg w-full max-w-sm flex flex-col gap-4 border border-hairline"
      >
        <div className="text-center mb-2">
          <h1 className="font-display text-2xl font-semibold text-text-primary mb-2">
            Join {invite.tenantName}
          </h1>
          <p className="text-text-muted text-sm">
            You've been invited as <span className="text-signal font-mono">{invite.role}</span>
            <br />
            {invite.email}
          </p>
        </div>

        {error && (
          <p className="text-status-duplicate text-sm">{error}</p>
        )}

        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
        <input
          type="password"
          placeholder="Choose a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-signal text-base font-medium text-sm p-2.5 rounded mt-2 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Joining...' : 'Accept invitation'}
        </button>

        <p className="text-text-muted text-sm text-center mt-2">
          Already have an account?{' '}
          <Link to="/login" className="text-signal hover:opacity-80">
            Log in
          </Link>
        </p>
      </form>
    </div>
  )
}

export default InviteAccept