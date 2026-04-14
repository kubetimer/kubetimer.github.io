import { Link, useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="bg-background-light text-text-main font-sans min-h-screen flex flex-col antialiased selection:bg-accent selection:text-primary-hover">
      <Nav />
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-paper-texture [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />
        </div>

        <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center">
          {/* Illustration */}
          <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-dashed border-primary/20 rounded-full animate-[spin_12s_linear_infinite]" />
            <div className="bg-surface-light rounded-full p-6 shadow-warm border border-[#FDE68A] relative">
              <span className="material-symbols-outlined text-8xl text-primary transform rotate-12" style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}>hourglass_disabled</span>
              <span className="absolute -top-2 -right-2 text-2xl text-text-muted animate-bounce material-symbols-outlined">question_mark</span>
              <span className="absolute bottom-2 -left-4 text-xl text-primary/60 animate-pulse material-symbols-outlined">history</span>
            </div>
          </div>

          {/* Typography */}
          <div className="space-y-6 mb-10">
            <div className="space-y-2">
              <p className="font-mono text-primary font-medium tracking-wider text-sm uppercase">Error 404</p>
              <h1 className="font-display font-bold text-5xl md:text-6xl text-text-main leading-tight">
                Resource Not Found
              </h1>
            </div>
            <p className="font-sans text-lg md:text-xl text-text-muted max-w-lg mx-auto leading-relaxed">
              It seems this page has exceeded its <span className="font-mono text-primary bg-primary/10 px-1 rounded text-base">Time-To-Live</span>. The resource you are looking for may have been garbage collected by our operators, or perhaps it never existed in this namespace.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigate(-1)}
              className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg shadow-primary/20 transform hover:-translate-y-0.5"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
              <span>Return to Present</span>
            </button>
            <Link
              to="/docs"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-surface-light text-text-main font-bold py-3 px-6 rounded-lg border border-border-color hover:border-primary/50 hover:bg-[#FFF7ED] transition-colors"
            >
              <span className="material-symbols-outlined text-xl text-text-muted">library_books</span>
              <span>Consult the Archives</span>
            </Link>
          </div>

          {/* Whimsical Detail */}
          <div className="mt-12 pt-8 border-t border-border-color w-full max-w-md">
            <div className="flex items-center justify-center gap-2 text-text-muted text-sm font-mono">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              <span>System Status:</span>
              <span className="text-text-main">Drift Detected</span>
            </div>
          </div>
        </div>
      </main>

      {/* Simplified Footer */}
      <footer className="bg-footer-bg border-t border-[#FCD34D] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-text-main mb-1">KubeTimer</p>
            <p className="text-sm text-text-muted">Academic precision for chaotic clusters.</p>
          </div>
          <div className="flex items-center gap-6">
            <a className="text-text-muted hover:text-primary transition-colors" href="https://github.com/kubetimer" target="_blank" rel="noopener noreferrer">
              <span className="sr-only">GitHub</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            </a>
            <a className="text-text-muted hover:text-primary transition-colors" href="#">
              <span className="sr-only">Twitter</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
            </a>
          </div>
          <div className="text-xs text-text-muted font-mono">
            &copy; 2024 KubeTimer. MIT License.
          </div>
        </div>
      </footer>
    </div>
  )
}
