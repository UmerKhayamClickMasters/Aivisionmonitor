'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, ArrowRight, Mail, MapPin, Phone, Loader2, CheckCircle } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
    setIsSubmitting(false);
  };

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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Get in touch</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Let&apos;s talk about your safety needs
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Book a walkthrough or send a note — we&apos;ll map your camera footprint, VLANs, retention, and rollout plan.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="border-t border-white/5 pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-bold text-white">Contact Information</h2>
                <p className="mt-4 text-slate-400">
                  Our team is ready to help you get started with AI Vision Monitor.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <Mail className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">Email</p>
                      <a href="mailto:sales@aivisionmonitor.com" className="text-base text-white hover:text-cyan-400">
                        sales@aivisionmonitor.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <MapPin className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">Headquarters</p>
                      <p className="text-base text-white">Remote-first · field teams US & EU</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <Phone className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">Hours</p>
                      <p className="text-base text-white">Sales & solutions: Mon–Fri, 8am–6pm local</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 rounded-xl border border-white/10 bg-slate-900/50 p-6">
                  <h3 className="text-lg font-semibold text-white">What to expect</h3>
                  <ul className="mt-4 space-y-3 text-sm text-slate-400">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-cyan-400" /> Typical reply within one business day
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-cyan-400" /> NDA available on request
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-cyan-400" /> Your footage stays under your control
                    </li>
                  </ul>
                </div>
              </div>

              {/* Form */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-500/10">
                      <CheckCircle className="h-8 w-8 text-cyan-400" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-white">Thank you!</h3>
                    <p className="mt-2 text-slate-400">
                      We&apos;ve received your message and will be in touch soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="mt-2 block w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-300">Work Email *</label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="mt-2 block w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="john@company.com"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-slate-300">Company</label>
                        <input
                          id="company"
                          type="text"
                          value={formData.company}
                          onChange={e => setFormData({ ...formData, company: e.target.value })}
                          className="mt-2 block w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                          placeholder="Company name"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-300">Phone</label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="mt-2 block w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message *</label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        className="mt-2 block w-full rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="Tell us about your facility and safety requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 py-4 text-base font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          Send message <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map / Office Locations */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Global Presence</h2>
              <p className="mt-4 text-slate-400">Serving facilities across 40+ countries</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { region: 'North America', offices: 'US & Canada', time: 'PST/MST/EST/CST' },
                { region: 'Europe', offices: 'UK, Germany, France', time: 'GMT/CET' },
                { region: 'Asia Pacific', offices: 'Australia, Japan, Singapore', time: 'AEST/JST/SGT' },
              ].map((loc, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/50 p-6 text-center">
                  <h3 className="text-lg font-semibold text-white">{loc.region}</h3>
                  <p className="mt-2 text-sm text-slate-400">{loc.offices}</p>
                  <p className="mt-1 text-xs text-cyan-400">{loc.time}</p>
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