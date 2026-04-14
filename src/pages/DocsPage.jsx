import { useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const sidebarSections = [
  {
    title: 'Getting Started',
    items: [
      { label: 'Installation', active: true },
      { label: 'Quick Start' },
      { label: 'Architecture' },
    ],
  },
  {
    title: 'Core Concepts',
    items: [
      { label: 'Event Loop' },
      { label: 'TTL Logic' },
      { label: 'Namespace Control' },
    ],
  },
  {
    title: 'Reference',
    items: [
      { label: 'CRD Reference' },
      { label: 'Annotations' },
      { label: 'Metrics' },
      { label: 'Troubleshooting' },
    ],
  },
]

const tocItems = ['Prerequisites', 'Using Helm', 'Verifying Installation', 'Upgrading', 'Uninstalling']

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      className="flex items-center gap-1.5 text-xs text-text-muted hover:text-white transition-colors"
      onClick={() => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
    >
      <span className="material-symbols-outlined text-[14px]">{copied ? 'check' : 'content_copy'}</span>
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

export default function DocsPage() {
  return (
    <Layout>
      <div className="flex-1 w-full max-w-[1400px] mx-auto flex items-start">
        {/* Sidebar */}
        <aside className="hidden md:block fixed md:sticky top-16 z-30 h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-border-color bg-background-vellum sidebar-scrollbar font-display">
          <div className="px-4 py-6 lg:py-8">
            <nav className="flex flex-col space-y-8">
              {sidebarSections.map((section) => (
                <div key={section.title}>
                  <h3 className="mb-3 px-3 text-sm font-bold uppercase tracking-wider text-text-muted">{section.title}</h3>
                  <div className="flex flex-col space-y-1">
                    {section.items.map((item) => (
                      <a
                        key={item.label}
                        href="#"
                        className={`group flex items-center gap-2 rounded-r-md border-l-[3px] px-3 py-2 text-sm font-medium transition-colors ${
                          item.active
                            ? 'border-primary bg-primary/10 font-bold text-primary'
                            : 'border-transparent text-text-main hover:border-primary/30 hover:bg-primary/5'
                        }`}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="relative flex-1 py-8 px-6 lg:px-12 xl:px-16 w-full max-w-4xl mx-auto text-left">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center text-sm text-text-muted mb-8 font-medium">
            <ol className="flex items-center space-x-2">
              <li><Link className="hover:text-primary transition-colors" to="/docs">Docs</Link></li>
              <li><span className="material-symbols-outlined text-[16px] text-text-muted/60">chevron_right</span></li>
              <li><a className="hover:text-primary transition-colors" href="#">Getting Started</a></li>
              <li><span className="material-symbols-outlined text-[16px] text-text-muted/60">chevron_right</span></li>
              <li aria-current="page" className="text-text-main font-semibold">Installation</li>
            </ol>
          </nav>

          <div className="markdown-content">
            <h1 className="font-display text-4xl font-bold text-text-main mb-4 tracking-tight">Installation Guide</h1>
            <p className="text-lg text-text-muted leading-relaxed font-sans mb-8">
              Get KubeTimer up and running in your cluster in minutes. We support installation via Helm charts, raw manifests, or Operator Lifecycle Manager (OLM).
            </p>

            {/* Prerequisites */}
            <div className="border-t border-border-color pt-8">
              <h2 className="font-display text-2xl font-bold text-text-main mb-4">Prerequisites</h2>
              <p className="text-text-main leading-relaxed font-sans">
                Before installing KubeTimer, ensure your environment meets the following requirements:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2 text-text-main font-sans mt-4">
                <li>Kubernetes cluster version <strong>1.19+</strong></li>
                <li><code className="bg-[#e7e5e4] text-text-main px-1.5 py-0.5 rounded text-sm font-mono">kubectl</code> configured to communicate with your cluster</li>
                <li>Helm v3 (recommended for managing updates)</li>
              </ul>
            </div>

            {/* Helm Install */}
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-text-main mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">sailing</span>
                Using Helm (Recommended)
              </h2>
              <p className="text-text-main leading-relaxed font-sans mb-4">
                The preferred way to install KubeTimer is via our official Helm chart. This method ensures all CRDs and RBAC permissions are correctly configured.
              </p>
              <div className="rounded-lg bg-code-bg shadow-warm overflow-hidden border border-[#1f1b16] my-6">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1f1b16] border-b border-[#3c3836]">
                  <span className="text-xs text-text-muted font-mono">bash</span>
                  <CopyButton text={`# 1. Add the KubeTimer Helm repository\nhelm repo add kubetimer https://charts.kubetimer.io\n\n# 2. Update your local Helm chart repository cache\nhelm repo update\n\n# 3. Install KubeTimer into the 'kubetimer-system' namespace\nhelm install kubetimer kubetimer/kubetimer \\\n  --namespace kubetimer-system \\\n  --create-namespace`} />
                </div>
                <div className="p-4 overflow-x-auto custom-scrollbar">
                  <pre className="font-mono text-sm text-code-text"><code><span className="text-[#7c6f64]"># 1. Add the KubeTimer Helm repository</span>{'\n'}helm repo add kubetimer https://charts.kubetimer.io{'\n\n'}<span className="text-[#7c6f64]"># 2. Update your local Helm chart repository cache</span>{'\n'}helm repo update{'\n\n'}<span className="text-[#7c6f64]"># 3. Install KubeTimer into the 'kubetimer-system' namespace</span>{'\n'}helm install kubetimer kubetimer/kubetimer \{'\n'}  --namespace kubetimer-system \{'\n'}  --create-namespace</code></pre>
                </div>
              </div>

              {/* Pro Tip */}
              <div className="my-8 flex gap-4 rounded-r-lg border-l-4 border-primary bg-accent-light/50 p-4">
                <div className="shrink-0 text-primary pt-0.5">
                  <span className="material-symbols-outlined">lightbulb</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-bold text-text-main mb-1">Pro Tip: Customizing Values</h4>
                  <p className="text-sm text-text-main leading-relaxed font-sans">
                    You can override default configuration by passing a custom values file using the{' '}
                    <code className="bg-primary/20 px-1 py-0.5 rounded font-mono text-xs">-f values.yaml</code> flag. See the{' '}
                    <a className="underline text-primary hover:text-secondary font-medium decoration-primary/30 underline-offset-2" href="#">Configuration</a> page for all available options.
                  </p>
                </div>
              </div>
            </div>

            {/* Verification */}
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-text-main mb-4">Verifying Installation</h2>
              <p className="text-text-main leading-relaxed font-sans mb-4">
                Once installed, verify that the controller pod is running and healthy:
              </p>
              <div className="rounded-lg bg-code-bg shadow-warm overflow-hidden border border-[#1f1b16] my-6">
                <div className="flex items-center justify-between px-4 py-2 bg-[#1f1b16] border-b border-[#3c3836]">
                  <span className="text-xs text-text-muted font-mono">bash</span>
                  <CopyButton text="kubectl get pods -n kubetimer-system" />
                </div>
                <div className="p-4 overflow-x-auto custom-scrollbar">
                  <pre className="font-mono text-sm text-code-text"><code>kubectl get pods -n kubetimer-system</code></pre>
                </div>
              </div>
              <p className="text-text-main leading-relaxed font-sans mb-4">
                You should see output similar to this:
              </p>
              <div className="rounded-lg bg-[#f5f2f0] border border-border-color p-4 my-4 font-mono text-sm text-text-main overflow-x-auto">
                NAME                             READY   STATUS    RESTARTS   AGE<br />
                kubetimer-controller-manager-0   1/1     Running   0          2m
              </div>
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-between pt-8 border-t border-border-color">
              <div />
              <a className="group flex flex-col items-end text-right" href="#">
                <span className="text-xs text-text-muted font-medium mb-1 uppercase tracking-wide">Next</span>
                <div className="flex items-center gap-2 text-primary font-display font-bold text-lg group-hover:text-secondary transition-colors">
                  Configuration
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </div>
              </a>
            </div>
          </div>
        </main>

        {/* Right TOC */}
        <aside className="hidden xl:block w-64 shrink-0 py-8 pr-8 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
          <h5 className="font-display font-bold text-sm text-text-main mb-4 uppercase tracking-wider">On this page</h5>
          <ul className="space-y-3 text-sm border-l border-border-color">
            {tocItems.map((item, i) => (
              <li key={item}>
                <a
                  className={`block pl-4 border-l-2 -ml-[1px] transition-all ${
                    i === 0
                      ? 'border-primary text-primary font-medium'
                      : 'border-transparent text-text-muted hover:text-text-main hover:border-[#d6d3d1]'
                  }`}
                  href="#"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-lg bg-background-vellum border border-border-color p-4">
            <h6 className="font-display font-bold text-sm text-text-main mb-2">Need Help?</h6>
            <p className="text-xs text-text-muted mb-3 font-sans">
              Join our community discord or open an issue on GitHub.
            </p>
            <a className="text-xs font-bold text-primary hover:underline font-sans" href="#">View Support Options →</a>
          </div>
        </aside>
      </div>
    </Layout>
  )
}
