import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Login failed')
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

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base font-sans px-4">
      <div className="font-mono text-xl font-semibold text-text-primary mb-8 tracking-tight">
        echoboard
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface p-8 rounded-lg w-full max-w-sm flex flex-col gap-4 border border-hairline"
      >
        <h1 className="font-display text-2xl font-semibold text-text-primary mb-2">
          Log in
        </h1>

        {error && (
          <p className="text-status-duplicate text-sm">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-signal text-base font-medium text-sm p-2.5 rounded mt-2 hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>

        <p className="text-text-muted text-sm text-center mt-2">
          Don't have an account?{' '}
          <Link to="/signup" className="text-signal hover:opacity-80">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Login