'use client';

import Link from 'next/link';
import { Shield, ArrowRight, Zap, Target, BarChart3, Smartphone, Link2, Eye, ShieldCheck, Cpu } from 'lucide-react';
import { Footer } from '@/components/footer';

const FEATURES = [
  {
    icon: Target,
    title: 'SIF Prevention',
    desc: 'Detect serious injury and fatality risks the moment they emerge, with AI alerts reaching your safety team in under two seconds.',
  },
  {
    icon: Zap,
    title: 'AI Coaching Clips',
    desc: 'Automatically generate short video clips of near-miss events and policy violations to use in daily toolbox talks and training.',
  },
  {
    icon: BarChart3,
    title: 'Democratic Safety',
    desc: 'Give every worker — not just managers — access to real-time safety intelligence through mobile dashboards built for the floor.',
  },
  {
    icon: Eye,
    title: 'PPE Compliance',
    desc: 'Verify hard hat, vest, gloves, and eyewear usage across every camera zone with automated compliance scoring and shift-level reporting.',
  },
  {
    icon: Cpu,
    title: 'Edge Processing',
    desc: 'All inference runs on-device at the camera. No footage ever leaves your facility — sub-one-second detection with zero cloud latency.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App',
    desc: 'Full safety command center in your pocket — review alerts, acknowledge incidents, and coach workers from anywhere on site.',
  },
  {
    icon: Link2,
    title: 'EHS Integrations',
    desc: 'Connect with Intelex, Cority, SAP EHS, and 50+ platforms via pre-built connectors so safety data flows without manual entry.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy Pod',
    desc: 'Anonymize worker identities by default with on-device blurring, ensuring compliance with GDPR, CCPA, and internal privacy policies.',
  },
];

const PLANS = [
  {
    name: 'Starter',
    price: 'Custom',
    desc: 'For pilot programs and small facilities',
    features: ['Up to 20 cameras', 'Core detection models', 'Email alerts', 'Basic dashboard', 'Standard support'],
  },
  {
    name: 'Professional',
    price: 'Custom',
    desc: 'For growing operations',
    features: ['21-100 cameras', 'All detection models', 'SMS/Email/Slack alerts', 'Advanced analytics', 'Priority support', 'API access', 'EHS integrations'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'For large-scale deployments',
    features: ['Unlimited cameras', 'Custom model training', 'Dedicated edge clusters', '24/7 phone support', 'Custom integrations', 'On-premise deployment', 'SLA guarantees'],
  },
];

export default function ProductPage() {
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Product</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Everything your safety team needs
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Mix and match models per site — roll out high-risk lines first, then expand to the yard and docks without re-architecting.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 ring-1 ring-white/5 transition hover:border-cyan-500/30">
                  <feature.icon className="h-8 w-8 text-cyan-400 mb-4" />
                  <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Pricing</h2>
              <p className="mt-4 text-slate-400">Tailored to your deployment size and requirements</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan, idx) => (
                <div key={idx} className={`relative rounded-2xl border bg-slate-900/50 p-6 ring-1 ${plan.popular ? 'border-cyan-500/50 ring-cyan-500/20' : 'border-white/10 ring-white/5'}`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-slate-950">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="mt-2 text-3xl font-bold text-cyan-400">{plan.price}</p>
                  <p className="mt-2 text-sm text-slate-400">{plan.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm text-slate-300">
                        <Shield className="h-4 w-4 text-cyan-400" /> {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`mt-6 block w-full rounded-lg py-3 text-center text-sm font-semibold transition ${plan.popular ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400' : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'}`}>
                    Contact Sales
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white">Have questions?</h2>
            <p className="mt-4 text-slate-400">Our team is here to help you choose the right plan</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-8 py-3 text-base font-semibold text-slate-950 hover:bg-cyan-400">
              Talk to sales <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>

        {/* Comparison */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Why Choose Us</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-slate-900/30 p-6">
                <h3 className="text-lg font-semibold text-white">AI Vision Monitor</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> Edge-first architecture</li>
                  <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> Sub-second detection</li>
                  <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> 50+ pre-trained models</li>
                  <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> No cloud dependency</li>
                  <li className="flex items-center gap-2"><span className="text-cyan-400">✓</span> GDPR compliant</li>
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/30 p-6">
                <h3 className="text-lg font-semibold text-white">Traditional Solutions</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-400">
                  <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Cloud-dependent</li>
                  <li className="flex items-center gap-2"><span className="text-red-400">✗</span> 2-5 second latency</li>
                  <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Limited models</li>
                  <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Video uploads required</li>
                  <li className="flex items-center gap-2"><span className="text-red-400">✗</span> Privacy concerns</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}