import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-footer-bg border-t border-yellow-300/50 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#D97706 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />
      <div className="max-w-[960px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          {/* Identity */}
          <div className="md:col-span-5 flex flex-col gap-5 text-left">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">hourglass_bottom</span>
              <h2 className="text-2xl font-bold font-display text-text-main">KubeTimer</h2>
            </div>
            <p className="text-text-main/80 leading-relaxed font-sans max-w-sm">
              An event-driven operator designed to eliminate resource waste.
              Created by <span className="font-bold text-text-main">Ryan Carvalho</span> as a University Final Project.
            </p>
            <div className="flex gap-2 mt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 border border-yellow-600/10 text-xs font-semibold text-yellow-800">
                <span className="material-symbols-outlined text-[14px]">school</span>
                Academic Project
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/40 border border-yellow-600/10 text-xs font-semibold text-yellow-800">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                v1.2.0
              </span>
            </div>
          </div>

          {/* Connect */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col gap-4 text-left">
            <h3 className="text-lg font-bold font-display text-primary border-b border-yellow-600/20 pb-2 mb-2 w-fit">Connect</h3>
            <nav className="flex flex-col gap-3">
              <a className="group flex items-center gap-2 text-text-main/80 hover:text-primary transition-colors duration-200" href="https://github.com/kubetimer" target="_blank" rel="noopener noreferrer">
                <span className="material-symbols-outlined text-lg">code</span>GitHub Repository
              </a>
              <a className="group flex items-center gap-2 text-text-main/80 hover:text-primary transition-colors duration-200" href="#">
                <span className="material-symbols-outlined text-lg">chat_bubble</span>Twitter / X
              </a>
              <a className="group flex items-center gap-2 text-text-main/80 hover:text-primary transition-colors duration-200" href="#">
                <span className="material-symbols-outlined text-lg">mail</span>Email Contact
              </a>
              <Link className="group flex items-center gap-2 text-text-main/80 hover:text-primary transition-colors duration-200" to="/blog">
                <span className="material-symbols-outlined text-lg">rss_feed</span>Blog Archive
              </Link>
            </nav>
          </div>

          {/* Open Source */}
          <div className="md:col-span-3 md:col-start-10 flex flex-col gap-4 text-left">
            <h3 className="text-lg font-bold font-display text-primary border-b border-yellow-600/20 pb-2 mb-2 w-fit">Open Source</h3>
            <p className="text-text-main/80 text-sm leading-relaxed mb-2 font-sans">
              KubeTimer is free for academic and commercial use. We believe in accessible tooling for everyone.
            </p>
            <div className="bg-white/50 p-4 rounded-lg border border-yellow-600/10 shadow-sm">
              <div className="flex items-center gap-2 mb-1 text-primary">
                <span className="material-symbols-outlined text-xl">policy</span>
                <span className="font-bold font-display text-sm">MIT License</span>
              </div>
              <p className="text-xs text-text-muted font-sans">
                Permission is hereby granted, free of charge, to any person obtaining a copy of this software...
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-yellow-600/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted font-sans">
          <p>&copy; 2024 KubeTimer. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
            <button className="flex items-center gap-1 hover:text-primary transition-colors group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to Top
              <span className="material-symbols-outlined text-lg group-hover:-translate-y-1 transition-transform">arrow_upward</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
