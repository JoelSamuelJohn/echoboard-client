import { Link } from "react-router-dom";

function Landing() {

  return (
    <div className="min-h-screen bg-base text-text-primary font-sans">
      <div className="relative overflow-hidden">
        {/* Background layer — circuit traces, rings, dot-grids */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Concentric rings, top-left, nudged down */}
          <div
            className="absolute -left-24 top-12 w-[400px] h-[400px] rounded-full border border-white/15"
            style={{ boxShadow: "0 0 40px 0 rgba(230,233,240,0.05)" }}
          />
          <div
            className="absolute -left-8 top-28 w-[280px] h-[280px] rounded-full border border-white/[0.18]"
            style={{ boxShadow: "0 0 30px 0 rgba(230,233,240,0.06)" }}
          />
          <div
            className="absolute left-8 top-44 w-[160px] h-[160px] rounded-full border border-white/20"
            style={{ boxShadow: "0 0 24px 0 rgba(230,233,240,0.08)" }}
          />
          {/* Center dot for the rings */}
          <div
            className="absolute left-[88px] top-[224px] w-2 h-2 rounded-full bg-signal animate-ring-pulse-slow"
            style={{ boxShadow: "0 0 12px 2px rgba(94,234,212,0.5)" }}
          />

          {/* Circuit trace lines */}
          <svg
            className="absolute left-0 top-16 w-[500px] h-[500px]"
            viewBox="0 0 500 500"
            fill="none"
            style={{ filter: "drop-shadow(0 0 3px rgba(230,233,240,0.15))" }}
          >
            <path
              d="M20 40 H140 V120 H240"
              stroke="#E6E9F0"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            <path
              d="M0 220 H90 V300 H210 V380"
              stroke="#E6E9F0"
              strokeOpacity="0.13"
              strokeWidth="1"
            />
            <path
              d="M30 420 H160 V470"
              stroke="#E6E9F0"
              strokeOpacity="0.11"
              strokeWidth="1"
            />
          </svg>

          {/* Wide dot-grid, fades toward center where text sits */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, #E6E9F0 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              opacity: 0.18,
              maskImage:
                "radial-gradient(ellipse 60% 55% at center, transparent 40%, black 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 60% 55% at center, transparent 40%, black 100%)",
            }}
          />
          <div
            className="absolute top-24 right-24 w-24 h-24 opacity-[0.22]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #E6E9F0 1.2px, transparent 1.2px)",
              backgroundSize: "14px 14px",
              filter: "drop-shadow(0 0 3px rgba(230,233,240,0.3))",
            }}
          />

          {/* Standalone accent dots */}
          <div
            className="absolute right-16 top-1/2 w-1.5 h-1.5 rounded-full bg-signal/70"
            style={{ boxShadow: "0 0 10px 1px rgba(94,234,212,0.4)" }}
          />
          <div
            className="absolute left-1/3 bottom-16 w-1 h-1 rounded-full bg-signal/50"
            style={{ boxShadow: "0 0 8px 1px rgba(94,234,212,0.3)" }}
          />
        </div>

        {/* Foreground content */}
        <div className="relative z-10">
          <nav className="sticky top-0 z-10 backdrop-blur bg-base/80 border-b border-hairline">
            <div className="flex items-center justify-between px-8 py-3.5 max-w-5xl mx-auto">
              <div className="font-mono text-2xl font-bold tracking-tight flex items-center gap-2">
                echoboard
                <span className="w-2 h-2 rounded-full bg-signal inline-block animate-pulse" />
              </div>
              <div className="flex items-center gap-6 text-sm">
                <Link
                  to="/login"
                  className="text-text-muted hover:text-text-primary transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="bg-signal text-base font-medium px-4 py-2 rounded hover:opacity-90 transition-opacity"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </nav>

          {/* Hero */}
          <section className="max-w-3xl mx-auto text-center px-4 pt-12 pb-14">
            <h1 className="font-display text-5xl font-semibold text-text-primary mb-4 leading-tight">
              Feedback and bug reports,
              <br />
              handled in <span className="text-signal">real time</span>.
            </h1>
            <p className="text-text-muted text-lg mb-6 max-w-xl mx-auto">
              Echoboard gives your users a place to report issues, and gives
              your team a live board to triage, track, and resolve them —
              instantly.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/signup"
                className="bg-signal text-base font-medium px-6 py-3 rounded hover:opacity-90 transition-opacity"
              >
                Get started
              </Link>
              <Link
                to="/login"
                className="border border-hairline text-text-primary px-6 py-3 rounded hover:bg-surface transition-colors"
              >
                Log in
              </Link>
            </div>
          </section>

          {/* Features */}
          <section className="max-w-4xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className="bg-surface/80 backdrop-blur-sm border border-white/10 rounded-lg p-6 animate-fade-up-in hover:-translate-y-1 hover:border-signal/30 transition-all duration-300"
              style={{ animationDelay: "0ms" }}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-mono text-xs text-signal">01</span>
                <div className="w-9 h-9 rounded-full bg-signal/10 border border-signal/30 flex items-center justify-center text-signal">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Collect feedback</h3>
              <p className="text-text-muted text-sm">
                A simple public form your users submit bugs and requests through
                — no login required on their end.
              </p>
            </div>

            <div
              className="bg-surface/80 backdrop-blur-sm border border-white/10 rounded-lg p-6 animate-fade-up-in hover:-translate-y-1 hover:border-signal/30 transition-all duration-300"
              style={{ animationDelay: "120ms" }}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-mono text-xs text-signal">02</span>
                <div className="w-9 h-9 rounded-full bg-signal/10 border border-signal/30 flex items-center justify-center text-signal">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">AI auto-categorized</h3>
              <p className="text-text-muted text-sm">
                Every report is automatically tagged and checked for duplicates,
                so your team's queue stays clean.
              </p>
            </div>

            <div
              className="bg-surface/80 backdrop-blur-sm border border-white/10 rounded-lg p-6 animate-fade-up-in hover:-translate-y-1 hover:border-signal/30 transition-all duration-300"
              style={{ animationDelay: "240ms" }}
            >
              <div className="flex items-start justify-between mb-2">
                <span className="font-mono text-xs text-signal">03</span>
                <div className="w-9 h-9 rounded-full bg-signal/10 border border-signal/30 flex items-center justify-center text-signal">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-medium mb-2">Live status updates</h3>
              <p className="text-text-muted text-sm">
                Status changes push instantly to your team's dashboard and to
                the person who reported it — no refresh needed.
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="border-t border-hairline bg-surface/40">
        <div className="max-w-5xl mx-auto px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8">
            <div>
              <div className="font-mono text-lg font-semibold text-text-primary mb-1">
                echoboard
              </div>
              <p className="text-text-muted text-sm">
                Real-time feedback, built for small teams.
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-text-muted bg-base border border-hairline rounded-full px-3 py-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-status-resolved inline-block animate-pulse" />
              All systems live
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-hairline">
            <span className="text-text-muted text-xs">© 2026 Echoboard</span>

            <a
              href="https://github.com/JoelSamuelJohn"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-muted hover:text-signal text-sm transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
