import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Signup() {
  const [companyName, setCompanyName] = useState('')
  const [name, setName] = useState('')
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
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ companyName, name, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Signup failed')
        setLoading(false)
        return
      }

      navigate('/login')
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
          Create your account
        </h1>

        {error && (
          <p className="text-status-duplicate text-sm">{error}</p>
        )}

        <input
          type="text"
          placeholder="Company name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-base border border-hairline text-text-primary text-sm p-2.5 rounded outline-none focus:border-signal"
        />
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
          {loading ? 'Creating account...' : 'Sign up'}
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

export default Signup