import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  FileJson,
  Code2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TerminalSquare,
  LineChart,
  MonitorSmartphone,
  Zap,
} from 'lucide-react';
import { demoJson, demoTemplate } from '@/lib/demo-content';

const stats = [
  { label: 'Templates shipped (30d)', value: '482', detail: 'lifecycle + marketing' },
  { label: 'Avg render latency', value: '118ms', detail: 'p95 on a MacBook Air' },
  { label: 'Automation coverage', value: '87%', detail: 'flows backed by MailRend' },
];

const steps = [
  {
    title: 'Structure your data',
    description: 'Paste JSON, sync your CMS, or call the API. We validate and prettify instantly.',
    icon: FileJson,
    badge: 'Data in',
  },
  {
    title: 'Compose in Liquid',
    description: 'Autocompletion for objects, filters, and loops without leaving the browser.',
    icon: Code2,
    badge: 'Logic layer',
  },
  {
    title: 'Ship production HTML',
    description: 'Export, preview, and QA directly inside the dashboard with brand-safe defaults.',
    icon: MonitorSmartphone,
    badge: 'Output',
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="hero-surface relative overflow-hidden grid-overlay">
        <div className="section-shell">
          <nav className="flex h-16 items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-semibold text-foreground heading-font">MailRend</p>
                <p className="text-xs uppercase tracking-[0.3em]">Liquid Studio</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link href="#examples" className="hover:text-foreground">Examples</Link>
              <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
              <a
                href="https://github.com/trephyyy/mailrend"
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
              <Button
                asChild
                size="sm"
                variant="subtle"
                className="bg-white text-slate-900 hover:bg-white/90"
              >
                <Link href="/dashboard">Launch App</Link>
              </Button>
            </div>
          </nav>

          <div className="grid gap-12 pb-24 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:pt-20">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                Live Render Engine
              </div>
              <div className="space-y-6">
                <h1 className="heading-font text-4xl font-semibold leading-tight text-white sm:text-6xl">
                  Ship Liquid emails faster with a SaaS-grade studio.
                </h1>
                <p className="text-lg text-white/70 sm:text-xl">
                  MailRend pairs your JSON payloads with Liquid templates, validates in real-time, and streams production HTML straight to marketing ops. No black boxes, no servers.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  variant="subtle"
                  className="h-12 rounded-full bg-white px-8 text-base text-slate-900 shadow-[0_25px_60px_rgba(15,23,42,0.35)] hover:bg-white/95"
                >
                  <Link href="/dashboard">
                    Try the live dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/30 bg-transparent px-8 text-base text-white hover:bg-white/10"
                >
                  <Link href="#examples">Watch demo</Link>
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="stat-card">
                    <p className="text-xs uppercase tracking-[0.3em] text-white/60">{stat.label}</p>
                    <p className="mt-3 text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="text-sm text-white/60">{stat.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel relative overflow-hidden p-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-white/50">
                <ShieldCheck className="h-4 w-4" />
                Live checker
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Input payload</span>
                    <span>JSON</span>
                  </div>
                  <pre className="mt-3 h-40 overflow-hidden text-ellipsis whitespace-pre-wrap text-sm text-white/80">{demoJson}</pre>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <span>Liquid template</span>
                    <span>v0.5</span>
                  </div>
                  <pre className="mt-3 h-32 overflow-hidden text-ellipsis whitespace-pre-wrap text-sm text-white/80">{demoTemplate}</pre>
                </div>
                <div className="rounded-2xl border border-primary/30 bg-primary/10 p-4 text-white">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.4em]">
                    <TerminalSquare className="h-4 w-4" />
                    Render log
                  </div>
                  <p className="mt-3 text-sm text-white/80">
                    Liquid compiled in 118ms · schema + accessibility checks passed · ready to export HTML.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="examples" className="section-padding">
        <div className="section-shell space-y-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Playbook</p>
              <h2 className="heading-font text-3xl sm:text-4xl">From payload to polished email.</h2>
              <p className="text-lg text-muted-foreground">
                The MailRend pipeline keeps your marketing team in the loop. See how JSON, Liquid, and HTML stay perfectly synced.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <LineChart className="h-4 w-4" />
              Instrumented for QA & approvals
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map(({ title, description, icon: Icon, badge }) => (
              <div key={title} className="panel h-full p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-primary">
                  <Icon className="h-4 w-4" />
                  {badge}
                </div>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>

          <div className="panel space-y-8 p-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <h3 className="heading-font text-2xl">What MailRend handles for you</h3>
                <p className="text-muted-foreground">
                  Paste any JSON payload, draft Liquid logic, and MailRend takes care of formatting, validation, and rendering. The
                  client-side engine runs the Liquid interpreter, so you never wait on a server round trip or expose customer data.
                </p>
                <p className="text-muted-foreground">
                  On every compile we highlight schema mismatches, show render timing, and keep your HTML export, preview, and QA checklist
                  perfectly aligned. Plug the output into your ESP or download it directly from the dashboard.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/50 p-6 text-sm text-muted-foreground">
                <p className="text-xs uppercase tracking-[0.3em] text-primary">Pipeline overview</p>
                <ul className="mt-4 space-y-3">
                  <li>• JSON is linted, pretty-printed, and stored locally for instant recall.</li>
                  <li>• Liquid templates receive inline error messaging with context on the failing tag or filter.</li>
                  <li>• Rendered HTML streams into both a code panel and a pixel-perfect preview for rapid QA.</li>
                  <li>• One-click exports produce shareable HTML bundles—no build steps, no servers.</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="section-shell pt-0 pb-16">
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/30 p-6 text-center sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Try it now</p>
            <h3 className="heading-font text-2xl">Open the dashboard to prototype your next email in minutes.</h3>
            <p className="text-sm text-muted-foreground">
              Live JSON and Liquid editors, instant previews, and export-ready HTML—no backend required.
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full px-8 text-base shadow-[0_20px_45px_rgba(56,189,248,0.25)]"
          >
            <Link href="/dashboard">
              Go to app
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>


      <footer className="border-t border-white/5 bg-black/40">
        <div className="section-shell py-12 text-sm text-muted-foreground">
          <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-foreground">
              <Zap className="h-5 w-5 text-primary" />
              <p className="heading-font text-lg">MailRend Studio</p>
            </div>
            <p>Crafted with Next.js, React, and LiquidJS · Client-side & serverless.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
