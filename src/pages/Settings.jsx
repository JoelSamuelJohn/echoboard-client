import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { authFetch } from '../utils/api'

function Settings() {
  const [tenant, setTenant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [upgrading, setUpgrading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const fetchTenant = async () => {
      const res = await authFetch('/tenant/')
      if (!res) return

      const data = await res.json()
      setTenant(data.tenant)
      setLoading(false)
    }

    fetchTenant()
  }, [])

  const handleUpgrade = async () => {
    setUpgrading(true)

    const res = await authFetch('/billing/create-checkout-session', {
      method: 'POST',
    })
    if (!res) return

    const data = await res.json()
    window.location.href = data.url
  }

  const feedbackUrl = tenant ? `${window.location.origin}/feedback/${tenant.slug}` : ''

  const handleCopy = () => {
    navigator.clipboard.writeText(feedbackUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-text-primary font-sans">
        Loading...
      </div>
    )
  }

  const creditPercent = Math.min(
    100,
    Math.round((tenant.ai_credits_used / tenant.ai_credits_limit) * 100)
  )

  return (
    <div className="min-h-screen bg-base text-text-primary font-sans flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-hairline flex flex-col p-5">
        <div className="font-mono text-xl font-semibold mb-8 tracking-tight">echoboard</div>
        <nav className="flex flex-col gap-1 text-base">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Dashboard
          </Link>
          <Link
            to="/dashboard/team"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Team
          </Link>
          <span className="flex items-center gap-2 px-3 py-2.5 rounded bg-surface text-text-primary font-medium">
            Settings
          </span>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-6">Settings</h1>

        {/* Feedback link */}
        <div className="bg-surface p-6 rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-1 text-text-primary">Your feedback link</h2>
          <p className="text-text-muted text-sm mb-4">
            Share this with your users so they can report bugs and feedback directly to you.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={feedbackUrl}
              className="flex-1 bg-base border border-hairline text-text-primary text-sm font-mono p-2.5 rounded outline-none"
            />
            <button
              onClick={handleCopy}
              className="bg-signal text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90 whitespace-nowrap"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Plan */}
        <div className="bg-surface p-6 rounded-lg">
          <h2 className="text-lg font-semibold mb-4 text-text-primary">Plan</h2>

          <div className="flex items-center justify-between mb-4">
            <span className="text-text-muted text-sm">Current plan</span>
            <span className="font-mono text-sm font-medium text-signal uppercase">
              {tenant.plan}
            </span>
          </div>

          <div className="mb-2 flex items-center justify-between">
            <span className="text-text-muted text-sm">AI credits used</span>
            <span className="font-mono text-sm text-text-primary">
              {tenant.ai_credits_used} / {tenant.ai_credits_limit}
            </span>
          </div>
          <div className="w-full h-2 bg-base rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-signal rounded-full"
              style={{ width: `${creditPercent}%` }}
            />
          </div>

          {tenant.plan === 'free' && (
            <button
              onClick={handleUpgrade}
              disabled={upgrading}
              className="bg-signal text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90 disabled:opacity-50"
            >
              {upgrading ? 'Redirecting...' : 'Upgrade to Pro'}
            </button>
          )}
        </div>
      </main>
    </div>
  )
}

export default Settings