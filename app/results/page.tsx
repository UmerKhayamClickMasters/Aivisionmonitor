'use client';

import Link from 'next/link';
import { Shield, ArrowRight, Building, Award, Globe, Clock } from 'lucide-react';
import { Footer } from '@/components/footer';

const STATS = [
  { value: '1,000+', label: 'Sites protected', icon: Building },
  { value: '50+', label: 'Detection categories', icon: Shield },
  { value: '<1s', label: 'Average response time', icon: Clock },
  { value: '99%', label: 'Data stays on-site', icon: Globe },
];

const TESTIMONIALS = [
  {
    quote: 'AI Vision Monitor reduced our incident rate by 67% in the first year. The ROI was evident within months.',
    company: 'Global Manufacturing Corp',
    role: 'VP EHS',
  },
  {
    quote: 'The AI coaching clips have transformed our safety culture. Workers actually want to watch them.',
    company: 'Logistics International',
    role: 'Director of Operations',
  },
  {
    quote: 'Real-time detection saved us from multiple near-miss disasters. Essential for any modern facility.',
    company: 'Cold Chain Solutions',
    role: 'Head of Safety',
  },
];

const CLIENTS = [
  'Fortune 500 Manufacturing', 'Global Logistics Co', 'Cold Chain Solutions',
  'Chemical Industries Inc', 'Food & Beverage Corp', 'Warehouse Solutions',
];

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/10 bg-slate-950/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/30">
              <Shield className="h-5 w-5 text-slate-950" />
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-sm font-semibold tracking-tight text-white">AI Vision Monitor</span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-cyan-400/90">AI Monitor</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {[
              ['/industries', 'Industries'],
              ['/platform', 'Platform'],
              ['/resources', 'Resources'],
              ['/blogs', 'Blogs'],
              ['/results', 'Results'],
              ['/product', 'Product'],
              ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-white">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden sm:inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200">
              Sign in
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
              Book demo <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero */}
        <section className="relative py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial_gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Results</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Trusted at scale
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                SOC 2 Type II in progress · GDPR-ready processing options · uptime SLA on managed edge clusters
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-t border-white/5 py-16 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {STATS.map((stat, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/50 p-6 text-center">
                  <stat.icon className="mx-auto h-8 w-8 text-cyan-400 mb-3" />
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">What our customers say</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t, idx) => (
                <blockquote key={idx} className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/50 p-6 ring-1 ring-white/5">
                  <p className="flex-1 text-sm leading-relaxed text-slate-300">"{t.quote}"</p>
                  <footer className="mt-4 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/90">{t.company}</p>
                    <p className="mt-1 text-xs text-slate-500">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Clients */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-white">Trusted by industry leaders</h2>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {CLIENTS.map((client, idx) => (
                <div key={idx} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-slate-400">
                  <Award className="h-4 w-4 text-cyan-400" /> {client}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white">Ready to achieve results?</h2>
            <p className="mt-4 text-slate-400">Join 1,000+ facilities already protected</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-3 text-base font-semibold text-slate-950 hover:bg-cyan-400">
              Get started <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* Case Studies */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Case Studies</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                { company: 'Global Manufacturing Corp', industry: 'Manufacturing', result: '67% incident reduction', duration: '12 months' },
                { company: 'Logistics International', industry: 'Logistics', result: '45% fewer near-misses', duration: '6 months' },
              ].map((study, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">{study.industry}</span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{study.company}</h3>
                  <div className="mt-4 flex gap-6">
                    <div>
                      <p className="text-2xl font-bold text-cyan-400">{study.result}</p>
                      <p className="text-xs text-slate-500">Result</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-cyan-400">{study.duration}</p>
                      <p className="text-xs text-slate-500">Timeline</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}