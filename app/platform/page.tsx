'use client';

import Link from 'next/link';
import { Shield, ArrowRight, Eye, Brain, Zap, Video, MonitorPlay, Radio, Wifi, Server, ShieldCheck } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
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
              <Link
                key={href}
                href={href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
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
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Platform</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                From pixels to action
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Edge-first AI platform that processes video feeds in real-time, detecting safety risks instantly — with no cloud dependency.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  step: '01',
                  Icon: Eye,
                  title: 'See',
                  desc: '24/7 ingest from fixed, PTZ, and NVR-forwarded sub-streams with health checks per channel. Supports RTSP, ONVIF, and direct camera protocols.',
                },
                {
                  step: '02',
                  Icon: Brain,
                  title: 'Reason',
                  desc: '50+ detection heads with evidence frames, confidence thresholds, and zone-aware policies. Models run entirely on-premise.',
                },
                {
                  step: '03',
                  Icon: Zap,
                  title: 'Act',
                  desc: 'PagerDuty-style escalation, coaching MP4s, CMMS/SAP hooks, and certified hard-stop relays for instant machine shutdowns.',
                },
              ].map((item, idx) => (
                <div key={idx} className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-8 ring-1 ring-white/5">
                  <span className="font-mono text-xs font-semibold tracking-widest text-cyan-400/70">{item.step}</span>
                  <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                    <item.Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specs */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Technical Specifications</h2>
              <p className="mt-4 text-slate-400">Enterprise-ready streaming and edge processing</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Video, label: 'Ingest', value: 'RTSP over TCP (UDP fallback) · ONVIF discovery optional' },
                { icon: MonitorPlay, label: 'Encoding', value: 'H.264 Baseline/Main or H.265 — 1080p @ 15–30 fps' },
                { icon: Radio, label: 'Timing', value: 'Keyframe / GOP every 2–4s · sub-second glass-to-glass' },
                { icon: Wifi, label: 'Bandwidth', value: '~2–5 Mbps per 1080p25 stream (H.265)' },
                { icon: Server, label: 'Edge Appliance', value: 'x64 or Jetson-class GPU · local retention & clip export' },
                { icon: ShieldCheck, label: 'Data Handling', value: 'Inference on-prem · optional cloud for metadata' },
              ].map((spec, idx) => (
                <div key={idx} className="flex gap-4 rounded-xl border border-white/10 bg-slate-950/50 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-900 text-cyan-300">
                    <spec.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{spec.label}</p>
                    <p className="mt-1 text-sm text-slate-300">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integration */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold text-white">Seamless Integrations</h2>
                <p className="mt-4 text-slate-400">
                  Connect with your existing EHS stack. Pre-built connectors for Intelex, Cority, SAP EHS, and 50+ platforms — so safety data flows without manual entry.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {['Intelex', 'Cority', 'SAP EHS', 'PagerDuty', 'Slack', 'ServiceNow'].map(name => (
                    <div key={name} className="flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-300">
                      {name}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-8 w-full">
                  <h3 className="text-lg font-semibold text-white mb-4">API Capabilities</h3>
                  <ul className="space-y-3 text-sm text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Real-time alert webhooks
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Camera health status API
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Compliance reporting endpoints
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Clip export & evidence retrieval
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white">Ready to see it in action?</h2>
            <p className="mt-4 text-slate-400">Get a personalized demo for your facility</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-3 text-base font-semibold text-slate-950 hover:bg-cyan-400">
              Request demo <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* Benefits */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Key Benefits</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { value: '<1s', label: 'Detection Latency', desc: 'Sub-second response time for instant alerts' },
                { value: '50+', label: 'AI Models', desc: 'Pre-trained models for various safety scenarios' },
                { value: '99%', label: 'On-Premise Data', desc: 'Video never leaves your facility' },
                { value: '24/7', label: 'Monitoring', desc: 'Round-the-clock AI-powered surveillance' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-900/30 p-5 text-center">
                  <p className="text-3xl font-bold text-cyan-400">{item.value}</p>
                  <p className="mt-1 font-semibold text-white">{item.label}</p>
                  <p className="mt-1 text-xs text-slate-400">{item.desc}</p>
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