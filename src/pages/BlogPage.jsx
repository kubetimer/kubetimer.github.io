import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const posts = [
  {
    date: 'May 12, 2024',
    type: 'Release',
    title: 'v1.2.0: Introducing Precision TTL',
    excerpt: "We've refactored the reconciliation loop to support second-based precision, moving away from the minute-based ticker. This reduces zombie resource time by an average of 45 seconds per cycle.",
  },
  {
    date: 'April 03, 2024',
    type: 'Case Study',
    title: 'Cutting Cloud Costs by 40% at FinTechScale',
    excerpt: 'How a mid-sized fintech startup implemented aggressive TTL policies on their preview environments to slash their AWS bill, without disrupting developer velocity.',
  },
  {
    date: 'March 15, 2024',
    type: 'Engineering',
    title: 'The Architecture of Event-Driven Operators',
    excerpt: 'A deep dive into why we chose an event-driven model over traditional polling for KubeTimer. We explore the Go code structure, the Informer pattern, and performance implications.',
  },
  {
    date: 'Feb 28, 2024',
    type: 'General',
    title: 'Hello, World.',
    excerpt: 'Announcing KubeTimer v1.0. We are building a simple, open-source tool to solve the complex problem of resource lifecycle management in Kubernetes.',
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
            Engineering notes, release logs, and case studies from the KubeTimer maintainers.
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

          {/* Load More */}
          <div className="flex justify-center pt-8 border-t border-primary/20">
            <button className="font-sans text-text-muted hover:text-primary transition-colors text-sm font-bold tracking-wide uppercase">
              Load older entries
            </button>
          </div>
        </div>
      </main>
    </Layout>
  )
}
