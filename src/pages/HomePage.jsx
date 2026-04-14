import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

export default function HomePage() {
  return (
    <Layout>
      <main className="flex-grow w-full max-w-[960px] mx-auto px-6 lg:px-0 flex flex-col items-center">
        {/* Hero */}
        <section className="w-full pt-20 pb-16 md:pt-32 md:pb-24 flex flex-col items-start text-left relative overflow-visible">
          <div className="absolute -top-10 -right-20 w-96 h-96 bg-accent rounded-full blur-[100px] opacity-60 -z-10" />
          <h1 className="font-serif text-5xl md:text-[64px] font-black leading-[1.1] tracking-tight text-text-main max-w-[800px] mb-6">
            Reduce Kubernetes waste.
          </h1>
          <p className="font-sans text-xl text-text-muted max-w-[600px] mb-10 leading-relaxed font-light">
            An event-driven operator managing resource lifecycles.{' '}
            <span className="font-medium text-primary">Stop polling. Start reacting.</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white shadow-warm transition-all hover:bg-primary-hover hover:-translate-y-0.5 active:translate-y-0" to="/docs">
              Get Started
            </Link>
            <Link className="inline-flex h-12 items-center justify-center rounded-lg border border-stone-200 bg-white px-8 text-base font-bold text-text-main shadow-sm transition-colors hover:bg-stone-50 hover:text-primary" to="/docs">
              Read the Docs
            </Link>
          </div>
        </section>

        {/* Wave Divider */}
        <div className="w-full overflow-hidden leading-none text-accent">
          <svg className="relative block w-[calc(100%+1.3px)] h-[60px]" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path className="fill-accent opacity-30" d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
          </svg>
        </div>

        {/* Event Driven Pitch */}
        <section className="w-full py-20 border-b border-dashed border-stone-200">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6 text-left">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase">
                <span className="w-8 h-[1px] bg-primary" />
                Event Driven
              </div>
              <h2 className="font-serif text-4xl font-bold text-text-main leading-tight">
                Stop polling.<br />Start reacting.
              </h2>
              <p className="font-sans text-lg text-text-muted leading-relaxed">
                Traditional cron jobs are inefficient, waking up needlessly to check empty queues. KubeTimer uses a Kubernetes-native event architecture to clean up resources the precise moment they expire.
              </p>
              <ul className="space-y-3 mt-2">
                <li className="flex items-start gap-3 text-text-main font-medium">
                  <span className="material-symbols-outlined text-primary text-xl mt-0.5">bolt</span>
                  Zero idle resource consumption
                </li>
                <li className="flex items-start gap-3 text-text-main font-medium">
                  <span className="material-symbols-outlined text-primary text-xl mt-0.5">precision_manufacturing</span>
                  Millisecond-precision cleanup
                </li>
              </ul>
            </div>
            <div className="relative bg-background-vellum p-8 rounded-xl border border-stone-200 shadow-warm flex flex-col items-center justify-center gap-8 min-h-[300px]">
              <div className="flex items-center gap-4 z-10">
                <div className="flex flex-col items-center gap-2 opacity-40 grayscale">
                  <span className="material-symbols-outlined text-5xl">schedule</span>
                  <span className="font-mono text-xs">CRON (POLL)</span>
                </div>
                <span className="material-symbols-outlined text-stone-300">arrow_forward</span>
                <div className="flex flex-col items-center gap-2 text-primary scale-110">
                  <div className="p-4 bg-white rounded-full shadow-md border border-accent">
                    <span className="material-symbols-outlined text-5xl">electric_bolt</span>
                  </div>
                  <span className="font-mono text-xs font-bold">EVENT</span>
                </div>
              </div>
              <p className="text-center text-sm text-text-muted italic max-w-xs z-10">
                "Why ask every minute if it's time, when the clock can just tell you?"
              </p>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="w-full py-20">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-text-main mb-4">Clean up automatically</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">Keep your clusters hygienic and cost-effective without manual intervention.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="group bg-background-vellum p-8 rounded-xl border border-stone-200 hover:border-secondary transition-colors shadow-sm hover:shadow-warm relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-8xl text-primary">science</span>
              </div>
              <div className="w-12 h-12 bg-white rounded-lg border border-stone-200 flex items-center justify-center mb-6 text-primary shadow-sm z-10 relative">
                <span className="material-symbols-outlined">science</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-text-main mb-3 z-10 relative">Temporary Environments</h3>
              <p className="text-text-muted leading-relaxed z-10 relative">
                Auto-delete QA namespaces or preview environments after 24 hours. Prevent "zombie" deployments from eating up your cluster quota.
              </p>
            </div>
            <div className="group bg-background-vellum p-8 rounded-xl border border-stone-200 hover:border-secondary transition-colors shadow-sm hover:shadow-warm relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-8xl text-primary">savings</span>
              </div>
              <div className="w-12 h-12 bg-white rounded-lg border border-stone-200 flex items-center justify-center mb-6 text-primary shadow-sm z-10 relative">
                <span className="material-symbols-outlined">savings</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-text-main mb-3 z-10 relative">Cost Reduction</h3>
              <p className="text-text-muted leading-relaxed z-10 relative">
                Ensure CI/CD runners and expensive GPU pods don't hang indefinitely if a pipeline crashes or a job is abandoned.
              </p>
            </div>
          </div>
        </section>

        {/* Code Annotation Section */}
        <section className="w-full py-16 mb-16 rounded-2xl bg-gradient-to-br from-background-vellum to-white border border-stone-200 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div className="grid md:grid-cols-5 gap-12 items-center relative z-10">
            <div className="md:col-span-2 space-y-6 text-left">
              <h2 className="font-serif text-3xl font-bold text-text-main">Just one annotation.</h2>
              <p className="text-text-muted text-lg">
                Add a single line to your YAML. KubeTimer watches for the annotation and handles the rest.
              </p>
              <div className="flex flex-col gap-3 text-sm font-medium text-text-main">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">1</span>
                  Install the operator
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">2</span>
                  Annotate your resources
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">3</span>
                  Relax
                </div>
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="rounded-xl overflow-hidden shadow-2xl bg-code-bg border border-stone-800 transform md:rotate-1 transition-transform hover:rotate-0 duration-500">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1d2021] border-b border-[#3c3836]">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#fb4934]" />
                    <div className="w-3 h-3 rounded-full bg-[#fabd2f]" />
                    <div className="w-3 h-3 rounded-full bg-[#b8bb26]" />
                  </div>
                  <div className="text-xs font-mono text-[#a89984]">namespace.yaml</div>
                  <button
                    aria-label="Copy code"
                    className="text-[#a89984] hover:text-white group relative"
                    onClick={() => {
                      navigator.clipboard.writeText(`apiVersion: v1\nkind: Namespace\nmetadata:\n  name: demo-env\n  annotations:\n    kubetimer.io/ttl: "24h"`)
                    }}
                  >
                    <span className="material-symbols-outlined text-sm">content_copy</span>
                  </button>
                </div>
                <div className="p-6 overflow-x-auto custom-scrollbar">
                  <pre className="font-mono text-sm leading-relaxed text-code-text"><span className="text-[#fb4934]">apiVersion:</span> v1{'\n'}<span className="text-[#fb4934]">kind:</span> Namespace{'\n'}<span className="text-[#fb4934]">metadata:</span>{'\n'}  <span className="text-[#fb4934]">name:</span> demo-env{'\n'}  <span className="text-[#fb4934]">annotations:</span>{'\n'}    <span className="bg-[#fabd2f]/20 text-[#fabd2f] px-1 rounded border border-[#fabd2f]/40">kubetimer.io/ttl: "24h"</span> <span className="text-[#928374] italic"># Deletes automatically</span></pre>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  )
}
