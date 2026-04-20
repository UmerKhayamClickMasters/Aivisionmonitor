'use client';

import Link from 'next/link';
import { Shield, ArrowRight, Calendar, ChevronRight } from 'lucide-react';
import { Footer } from '@/components/footer';

const BLOG_POSTS = [
  {
    slug: 'ai-vision-workforce-productivity',
    title: 'How AI vision improves workforce productivity safely',
    excerpt: 'Discover how computer vision technology is transforming workplace safety while boosting operational efficiency across industrial facilities.',
    date: '2026-04-15',
    readTime: '8 min read',
    category: 'Workforce Safety',
  },
  {
    slug: 'cold-storage-monitoring-edge-ai',
    title: 'Cold storage monitoring best practices with edge AI',
    excerpt: 'Learn how edge AI is revolutionizing temperature monitoring and worker safety in extreme cold environments.',
    date: '2026-04-08',
    readTime: '6 min read',
    category: 'Case Study',
  },
  {
    slug: 'chemical-facility-incident-prevention',
    title: 'Chemical facility incident prevention playbook',
    excerpt: 'A comprehensive guide to implementing AI-powered safety monitoring in chemical processing facilities.',
    date: '2026-03-28',
    readTime: '10 min read',
    category: 'Implementation',
  },
  {
    slug: 'ppe-compliance-automation',
    title: 'Automating PPE compliance with computer vision',
    excerpt: 'How AI is making real-time PPE monitoring scalable and affordable for facilities of all sizes.',
    date: '2026-03-20',
    readTime: '7 min read',
    category: 'Technology',
  },
  {
    slug: 'edge-vs-cloud-detection',
    title: 'Edge vs cloud: The case for on-premise AI detection',
    excerpt: 'Why processing video locally delivers faster response times and better security for industrial applications.',
    date: '2026-03-12',
    readTime: '5 min read',
    category: 'Technology',
  },
  {
    slug: 'near-miss-coaching-clips',
    title: 'Using near-miss footage for safety training',
    excerpt: 'How automatically generated coaching clips from real footage are changing safety culture.',
    date: '2026-03-05',
    readTime: '6 min read',
    category: 'Best Practices',
  },
];

export default function BlogsPage() {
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
          <div className="pointer-events-none absolute inset-0 bg-[radial_gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.15),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Blog</p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Latest Insights
              </h1>
              <div className="mt-4 h-[2px] w-16 mx-auto rounded-[2px] bg-cyan-400" />
              <p className="mt-6 text-lg text-slate-400">
                Stay updated with the latest in AI-powered workplace safety, industrial monitoring, and operational excellence.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-white/5 pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {BLOG_POSTS.map((post, idx) => (
                <article key={idx} className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/50 overflow-hidden ring-1 ring-white/5 transition hover:border-cyan-500/30">
                  <div className="aspect-video bg-slate-800 flex items-center justify-center">
                    <span className="text-4xl">📄</span>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="text-cyan-400 font-medium">{post.category}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {post.date}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold text-white group-hover:text-cyan-300 transition">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">{post.excerpt}</p>
                  </div>
                  <div className="border-t border-white/5 px-6 py-4">
                    <button className="inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:text-cyan-300">
                      Read article <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="border-t border-white/5 py-20 bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-white">Stay Updated</h2>
              <p className="mt-4 text-slate-400">Subscribe to our newsletter for the latest safety insights</p>
              <form className="mt-6 flex gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3 text-white ring-1 ring-white/10 focus:border-cyan-500"
                />
                <button type="submit" className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}