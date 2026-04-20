'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, Menu, X } from 'lucide-react';
import { Footer } from '@/components/footer';

const INDUSTRIES = {
  manufacturing: {
    name: 'Manufacturing',
    icon: '🏭',
    description: 'AI-powered safety monitoring for manufacturing facilities with real-time PPE compliance, machine safety, and SIF prevention.',
    features: [
      'Machine guarding compliance',
      'Ergonomic posture risk detection (RULA/REBA)',
      'Restricted area access control',
      'PPE compliance per zone',
      'Crane & overhead load safety',
      'SIF (Serious Injury/Fatality) risk scoring',
      'Hard Stop — machine halted in <1 second',
      'Shift-level safety score dashboards',
    ],
    stats: { cameras: '2,400+', alerts: '15K+/month', reduction: '67%' },
  },
  warehousing: {
    name: 'Warehousing',
    icon: '🏗️',
    description: 'Comprehensive safety monitoring for warehouses with forklift detection, pedestrian safety, and exclusion zone enforcement.',
    features: [
      'Forklift speeding detection (>15km/h alert)',
      'Pedestrian-vehicle proximity (<1.5m alert)',
      'Exclusion zone breach — instant alert',
      'Pallet stack height violations',
      'Loading dock unsafe docking detection',
      'PPE compliance: hi-vis vest, hard hat',
      'Near-miss event capture with video evidence',
      'Auto-generated coaching clips from real footage',
    ],
    stats: { cameras: '1,800+', alerts: '12K+/month', reduction: '54%' },
  },
  logistics: {
    name: 'Logistics & Freight',
    icon: '🚚',
    description: 'Safety solutions for logistics operations including truck dock safety, cargo monitoring, and driver behavior analysis.',
    features: [
      'Truck dock safety monitoring',
      'Cargo load compliance checks',
      'Vehicle proximity detection',
      'Driver behavior analysis',
      'Secured load verification',
      'Traffic pattern optimization',
      'Driver fatigue detection',
      'Real-time route safety scoring',
    ],
    stats: { cameras: '950+', alerts: '8K+/month', reduction: '45%' },
  },
  industryWorkforce: {
    name: 'Industry Workforce',
    icon: '👷',
    description: 'Workforce safety monitoring with lone-worker detection, contractor management, and dynamic PPE enforcement.',
    features: [
      'Lone-worker & man-down signals with escalation paths',
      'Contractor vs employee zones — badge-aware alerts',
      'Dynamic PPE: hi-vis, hard hat, gloves, eye protection by task',
      'Fatigue & posture nudges for long shifts (RULA/REBA-lite)',
      'Mobile crews — yard, line, and pop-up site coverage',
      'Toolbox-ready coaching clips from real near-miss footage',
      'Muster & evacuation headcount from camera zones',
      'Incident timelines for supervisors and union safety reps',
    ],
    stats: { cameras: '1,200+', alerts: '10K+/month', reduction: '52%' },
  },
  chemicals: {
    name: 'Chemicals',
    icon: '🧪',
    description: 'Specialized safety monitoring for chemical facilities with hazmat containment, spill detection, and emergency response.',
    features: [
      'Hazmat containment monitoring',
      'Chemical spill detection',
      'PPE compliance per area',
      'Restricted zone enforcement',
      'Ventilation system compliance',
      'Temperature/humidity alert thresholds',
      'Chemical transfer safety',
      'Emergency response triggers',
    ],
    stats: { cameras: '650+', alerts: '5K+/month', reduction: '61%' },
  },
  food: {
    name: 'Food & Beverage',
    icon: '🍔',
    description: 'Hygiene and safety monitoring for food processing facilities with clean room validation and cross-contamination prevention.',
    features: [
      'Hygiene compliance monitoring',
      'Clean room access validation',
      'Cross-contamination prevention',
      'Equipment safety interlocks',
      'PPE compliance per station',
      'Production line speed monitoring',
      'Temperature zone compliance',
      'Staff rotation safety tracking',
    ],
    stats: { cameras: '420+', alerts: '3K+/month', reduction: '38%' },
  },
  coldStorage: {
    name: 'Cold Storage',
    icon: '🧊',
    description: 'Temperature and safety monitoring for cold storage facilities with thermal stress detection and frost prevention.',
    features: [
      'Temperature deviation alerts',
      'Thermal stress detection',
      'Equipment malfunction alerts',
      'PPE compliance in extreme cold',
      'Fall prevention on icy surfaces',
      'Humidity monitoring',
      'Frost buildup detection',
      'Emergency response protocols',
    ],
    stats: { cameras: '380+', alerts: '2.5K+/month', reduction: '42%' },
  },
};

export default function IndustriesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('manufacturing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const industryKeys = Object.keys(INDUSTRIES) as Array<keyof typeof INDUSTRIES>;
  const currentIndustry = INDUSTRIES[selectedIndustry as keyof typeof INDUSTRIES];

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
            <Link
              href="/login"
              className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950"
            >
              Book demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-[90] bg-slate-950 md:hidden">
          <nav className="flex flex-col p-4 space-y-2">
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
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="pt-16">
        <section className="relative py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center lg:mx-0 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Industries</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Built for your operations
              </h1>
              <div className="mt-4 h-[2px] w-16 rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Specialized AI safety monitoring tailored to your industry. From manufacturing floors to cold storage warehouses, we understand your unique challenges.
              </p>
            </div>

            {/* Industry Tabs */}
            <div className="mb-10 flex flex-wrap justify-center gap-2 lg:justify-start">
              {industryKeys.map(key => (
                <button
                  key={key}
                  onClick={() => setSelectedIndustry(key)}
                  className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all ${
                    selectedIndustry === key
                      ? 'bg-gradient-to-b from-cyan-500/25 to-cyan-600/10 text-white ring-1 ring-cyan-400/40'
                      : 'border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="text-lg">{INDUSTRIES[key].icon}</span>
                  {INDUSTRIES[key].name}
                </button>
              ))}
            </div>

            {/* Industry Content */}
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <div className="aspect-video rounded-2xl border border-white/10 bg-slate-900/50 overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <span className="text-6xl">{currentIndustry.icon}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-white">{currentIndustry.name}</h2>
                <p className="mt-4 text-slate-400">{currentIndustry.description}</p>

                {/* Stats */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <div className="rounded-lg border border-white/10 bg-slate-900/50 p-4 text-center">
                    <p className="text-2xl font-bold text-cyan-400">{currentIndustry.stats.cameras}</p>
                    <p className="text-xs text-slate-500">Cameras</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-slate-900/50 p-4 text-center">
                    <p className="text-2xl font-bold text-cyan-400">{currentIndustry.stats.alerts}</p>
                    <p className="text-xs text-slate-500">Alerts/Month</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-slate-900/50 p-4 text-center">
                    <p className="text-2xl font-bold text-cyan-400">{currentIndustry.stats.reduction}</p>
                    <p className="text-xs text-slate-500">Incident Reduction</p>
                  </div>
                </div>

                <h3 className="mt-8 text-lg font-semibold text-white">Key Features</h3>
                <ul className="mt-4 space-y-3">
                  {currentIndustry.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-300">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-300">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  Request industry demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose AI Vision Monitor */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Why Choose AI Vision Monitor</h2>
              <p className="mt-4 text-slate-400">Trusted by industry leaders worldwide</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'Sub-Second Response', desc: 'Real-time detection with under 1 second latency for instant alerts and machine shutdowns.', icon: '⚡' },
                { title: 'Edge-First Privacy', desc: 'All processing happens on-premise. No video ever leaves your facility.', icon: '🔒' },
                { title: '50+ Detection Models', desc: 'Pre-trained models for PPE, safety zones, forklift proximity, and more.', icon: '🎯' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/50 p-6">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
            </div>
            <div className="mx-auto max-w-3xl space-y-4">
              {[
                { q: 'How long does implementation take?', a: 'Typical pilot deployment takes 4-6 weeks for 10-40 cameras. Full facility rollout depends on camera count and complexity.' },
                { q: 'What cameras do you support?', a: 'We support any ONVIF-compliant IP camera. Our field teams work with Axis, Bosch, Hanwha, Hikvision, and Uniview.' },
                { q: 'Is the system SOC 2 compliant?', a: 'Yes, SOC 2 Type II certification is in progress. We also offer GDPR-ready processing options.' },
              ].map((faq, idx) => (
                <div key={idx} className="rounded-lg border border-white/10 bg-slate-900/30 p-5">
                  <h3 className="font-semibold text-white">{faq.q}</h3>
                  <p className="mt-2 text-sm text-slate-400">{faq.a}</p>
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