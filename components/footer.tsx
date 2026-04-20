import Link from 'next/link';
import { Shield, Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';

const COMPANY_CONTACT = {
  email: 'sales@aivisionmonitor.com',
  hq: 'Remote-first · field teams US & EU',
  hours: 'Sales & solutions: Mon–Fri, 8am–6pm local',
};

export function Footer() {
  return (
    <footer className="bg-[#080b10] px-6 py-14 sm:px-10 lg:px-20 lg:pb-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[16px] font-bold text-white">AI Vision Monitor</p>
            <p className="mt-2 max-w-[220px] text-[12px] leading-[1.6] text-[#475569]">
              AI-powered workplace safety built for the modern industrial enterprise. Trusted by 1,000+ facilities
              across 40 countries.
            </p>
            <p className="mt-2 text-[12px] text-[#64748b]">Developed by Clickmasters.</p>
          </div>

          <nav aria-label="Product links">
            <p className="mb-[14px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00e6a8]">Product</p>
            <Link href="/product" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Pricing</Link>
            <Link href="/platform" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Platform</Link>
            <Link href="/resources" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Resources</Link>
            <Link href="/product" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">API Docs</Link>
            <Link href="/contact" className="block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Status Page</Link>
          </nav>

          <nav aria-label="Company links">
            <p className="mb-[14px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00e6a8]">Company</p>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">About Us</Link>
            <Link href="/blogs" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Blog</Link>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Careers</Link>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Press Kit</Link>
            <Link href="/contact" className="block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Contact Sales</Link>
          </nav>

          <nav aria-label="Legal links">
            <p className="mb-[14px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00e6a8]">Legal</p>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Privacy Policy</Link>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Terms of Use</Link>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Cookie Settings</Link>
            <Link href="/contact" className="mb-[9px] block text-[13px] text-[#64748b] hover:text-[#94a3b8]">Security</Link>
            <Link href="/contact" className="block text-[13px] text-[#64748b] hover:text-[#94a3b8]">GDPR Compliance</Link>
          </nav>
        </div>

        <div className="mt-10 border-t border-[#1e2530]" />

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[11px] text-[#334155]">© 2026 AI Vision Monitor All rights reserved.</p>
          <div className="flex items-center gap-2">
            {[
              { href: '/contact', label: 'LinkedIn', Icon: Linkedin },
              { href: '/contact', label: 'X / Twitter', Icon: Twitter },
              { href: '/contact', label: 'YouTube', Icon: Youtube },
            ].map(({ href, label, Icon }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#1e2530] bg-[#0d1117] text-[#475569] hover:text-[#94a3b8]"
              >
                <Icon className="h-[13px] w-[13px]" strokeWidth={1.8} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}