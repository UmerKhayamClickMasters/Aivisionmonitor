'use client';

import Link from 'next/link';
import { Shield, ArrowRight, Camera, Download, FileText, BookOpen, Video, Server } from 'lucide-react';
import { Footer } from '@/components/footer';

export default function ResourcesPage() {
  const resources = [
    {
      type: 'Guide',
      title: 'Camera Deployment Guide',
      description: 'Best practices for installing IP cameras in industrial environments. Covers mounting, positioning, and network configuration.',
      icon: FileText,
    },
    {
      type: 'Technical',
      title: 'Edge Processing Architecture',
      description: 'Deep dive into our edge-first architecture. Learn how inference runs on-premise with sub-second latency.',
      icon: Server,
    },
    {
      type: 'Case Study',
      title: 'Manufacturing Safety ROI',
      description: 'How a Fortune 500 manufacturer achieved 67% incident reduction in 12 months with AI Vision Monitor.',
      icon: BookOpen,
    },
    {
      type: 'Guide',
      title: 'Integration Setup Manual',
      description: 'Step-by-step guide for connecting with Intelex, Cority, SAP EHS, and other EHS platforms.',
      icon: FileText,
    },
    {
      type: 'Technical',
      title: 'Streaming Protocol Reference',
      description: 'Complete reference for RTSP, ONVIF, and direct camera integrations. Includes troubleshooting tips.',
      icon: Video,
    },
    {
      type: 'Case Study',
      title: 'Cold Storage Implementation',
      description: 'Temperature monitoring and worker safety in extreme cold environments — lessons learned.',
      icon: BookOpen,
    },
  ];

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
        <section className="relative py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Resources</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Documentation & Guides
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Technical documentation, implementation guides, and case studies to help you get the most out of AI Vision Monitor.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource, idx) => (
                <div key={idx} className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/50 p-6 ring-1 ring-white/5 transition hover:border-cyan-500/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400/80">{resource.type}</span>
                    <resource.icon className="h-5 w-5 text-slate-500" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-cyan-300 transition">{resource.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-slate-400">{resource.description}</p>
                  <button className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300">
                    <Download className="h-4 w-4" /> Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Camera Gallery */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Reference Installations</h2>
              <p className="mt-4 text-slate-400">Typical mounting patterns we see in production environments</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: 'Industrial IP Cameras', desc: 'ONVIF Profile S / T fixed domes and bullets', tags: ['PoE+', 'IP66+', 'WDR'] },
                { title: 'PTZ & Multi-imager', desc: 'Yards, docks, and long aisles coverage', tags: ['Presets', 'Zone mapping'] },
                { title: 'Existing NVR / VMS', desc: 'Pull sub-streams or direct camera RTSP', tags: ['RTSP', 'Dedicated VLAN'] },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/50 p-5">
                  <div className="aspect-[4/3] rounded-lg bg-slate-900 mb-4 flex items-center justify-center">
                    <Camera className="h-12 w-12 text-slate-600" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map(tag => (
                      <span key={tag} className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Support */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white">Need Help?</h2>
              <p className="mt-4 text-slate-400">Our support team is here to assist you</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'Technical Support', desc: 'Get help with camera setup, integration, and troubleshooting.', icon: '📞' },
                { title: 'Training Resources', desc: 'Access video tutorials, documentation, and best practices.', icon: '📚' },
                { title: 'Community Forum', desc: 'Connect with other users and share experiences.', icon: '💬' },
              ].map((item, idx) => (
                <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/50 p-6 text-center">
                  <span className="text-4xl">{item.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.desc}</p>
                  <Link href="/contact" className="mt-4 inline-block text-sm font-medium text-cyan-400 hover:text-cyan-300">
                    Contact support →
                  </Link>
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