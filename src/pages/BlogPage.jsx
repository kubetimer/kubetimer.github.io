import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const posts = [
  {
    date: 'December, 2025',
    type: 'Release',
    title: 'v0.1: The time-based version',
    excerpt: "Historical note from Kubetimer v0.1. This initial version tried to solve the problem of temporary applications, but failed to do it efficiently. The operator would check every 5 minutes for expired resources, causing unnecessary resource consumption, applications checks and, the worse: could not do it precisely.",
  },
  {
    date: 'April, 2026',
    type: 'General',
    title: 'Hello, World.',
    excerpt: 'Announcing Kubetimer v0.1. We are building a simple, open-source tool to solve the complex problem of resource lifecycle management in Kubernetes.',
  },
]

export default function BlogPage() {
  return (
    <Layout>
      <main className="flex-grow flex flex-col items-center w-full px-6 py-16 md:py-24">
        {/* Header */}
        <div className="w-full max-w-[700px] mb-16 text-center md:text-left">
          <h2 className="font-display font-black text-5xl md:text-6xl text-text-main mb-6 tracking-tight leading-none">The Journal</h2>
          <p className="font-display italic text-xl md:text-2xl text-text-muted font-normal leading-relaxed">
            Engineering notes, release logs, and case studies from the Kubetimer maintainers.
          </p>
        </div>

        {/* Blog Feed */}
        <div className="w-full max-w-[700px] flex flex-col gap-12">
          {posts.map((post, i) => (
            <article key={i} className="group relative flex flex-col md:flex-row gap-6 md:gap-12 items-baseline text-left">
              <div className="shrink-0 w-32 md:text-right pt-2">
                <span className="font-display text-text-muted text-lg font-medium block">{post.date}</span>
                <span className="font-sans text-xs font-bold text-primary uppercase tracking-wider mt-1 block">{post.type}</span>
              </div>
              <div className={`flex-1 pb-12 ${i < posts.length - 1 ? 'border-b border-primary/20' : ''}`}>
                <Link className="block group-hover:text-primary transition-colors duration-200" to="/404">
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-text-main mb-3 leading-tight group-hover:text-primary">{post.title}</h3>
                </Link>
                <p className="font-sans text-text-main/80 text-lg leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex items-center gap-2">
                  <Link className="text-primary font-bold text-sm hover:text-primary-hover hover:underline decoration-2 underline-offset-4 flex items-center gap-1" to="/404">
                    Read Entry
                    <span className="material-symbols-outlined text-[16px] leading-none pt-0.5">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </Layout>
  )
}
