'use client';

import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  Brain,
  Camera,
  ChevronRight,
  Cpu,
  Eye,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MonitorPlay,
  Play,
  Radio,
  Server,
  Shield,
  ShieldCheck,
  Twitter,
  Video,
  Wifi,
  Youtube,
  Zap,
} from 'lucide-react';

import { ContactForm } from '@/components/contact-form';

// Industry data with detection features
const INDUSTRIES = {
  manufacturing: {
    name: 'Manufacturing',
    icon: '🏭',
    video: '/videos/manufacturing.mp4',
    features: [
      '✓ Machine guarding compliance',
      '✓ Ergonomic posture risk detection (RULA/REBA)',
      '✓ Restricted area access control',
      '✓ PPE compliance per zone',
      '✓ Crane & overhead load safety',
      '✓ SIF (Serious Injury/Fatality) risk scoring',
      '✓ Hard Stop — machine halted in <1 second',
      '✓ Shift-level safety score dashboards',
    ],
  },
  warehousing: {
    name: 'Warehousing',
    icon: '🏗️',
    video: '/videos/warehousing.mp4',
    features: [
      '✓ Forklift speeding detection (>15km/h alert)',
      '✓ Pedestrian-vehicle proximity (<1.5m alert)',
      '✓ Exclusion zone breach — instant alert',
      '✓ Pallet stack height violations',
      '✓ Loading dock unsafe docking detection',
      '✓ PPE compliance: hi-vis vest, hard hat',
      '✓ Near-miss event capture with video evidence',
      '✓ Auto-generated coaching clips from real footage',
    ],
  },
  logistics: {
    name: 'Logistics & Freight',
    icon: '🚚',
    video: '/videos/logistics.mp4',
    features: [
      '✓ Truck dock safety monitoring',
      '✓ Cargo load compliance checks',
      '✓ Vehicle proximity detection',
      '✓ Driver behavior analysis',
      '✓ Secured load verification',
      '✓ Traffic pattern optimization',
      '✓ Driver fatigue detection',
      '✓ Real-time route safety scoring',
    ],
  },
  industryWorkforce: {
    name: 'Industry Workforce',
    icon: '👷',
    video: '/videos/workforce-productivity.mp4',
    features: [
      '✓ Lone-worker & man-down signals with escalation paths',
      '✓ Contractor vs employee zones — badge-aware alerts',
      '✓ Dynamic PPE: hi-vis, hard hat, gloves, eye protection by task',
      '✓ Fatigue & posture nudges for long shifts (RULA/REBA-lite)',
      '✓ Mobile crews — yard, line, and pop-up site coverage',
      '✓ Toolbox-ready coaching clips from real near-miss footage',
      '✓ Muster & evacuation headcount from camera zones',
      '✓ Incident timelines for supervisors and union safety reps',
    ],
  },
  chemicals: {
    name: 'Chemicals',
    icon: '🧪',
    video: '/videos/chemical-industry.mp4',
    features: [
      '✓ Hazmat containment monitoring',
      '✓ Chemical spill detection',
      '✓ PPE compliance per area',
      '✓ Restricted zone enforcement',
      '✓ Ventilation system compliance',
      '✓ Temperature/humidity alert thresholds',
      '✓ Chemical transfer safety',
      '✓ Emergency response triggers',
    ],
  },
  food: {
    name: 'Food & Beverage',
    icon: '🍔',
    video: '/videos/food.mp4',
    features: [
      '✓ Hygiene compliance monitoring',
      '✓ Clean room access validation',
      '✓ Cross-contamination prevention',
      '✓ Equipment safety interlocks',
      '✓ PPE compliance per station',
      '✓ Production line speed monitoring',
      '✓ Temperature zone compliance',
      '✓ Staff rotation safety tracking',
    ],
  },
  coldStorage: {
    name: 'Cold Storage',
    icon: '🧊',
    video: '/videos/cold-storage.mp4',
    features: [
      '✓ Temperature deviation alerts',
      '✓ Thermal stress detection',
      '✓ Equipment malfunction alerts',
      '✓ PPE compliance in extreme cold',
      '✓ Fall prevention on icy surfaces',
      '✓ Humidity monitoring',
      '✓ Frost buildup detection',
      '✓ Emergency response protocols',
    ],
  },
};

// Live detection feed items
const DETECTION_FEED = [
  { color: 'green', facility: 'WAREHOUSE — Zone B', message: 'Forklift speed normal — 12km/h' },
  { color: 'red', facility: 'MANUFACTURING — Line 3', message: 'PPE MISSING — Hard Hat' },
  { color: 'yellow', facility: 'COLD STORAGE', message: 'Pedestrian in forklift lane — 0.9m proximity' },
  { color: 'green', facility: 'LOGISTICS — Dock 7', message: 'Truck docking — restraints confirmed' },
  { color: 'red', facility: 'CHEMICALS', message: 'RESTRICTED ZONE BREACH — Alert sent' },
  { color: 'green', facility: 'FOOD & BEV', message: 'All PPE compliant — Shift A' },
  { color: 'green', facility: 'INDUSTRY WORKFORCE', message: 'Contractor headcount match — muster zone A clear' },
  { color: 'yellow', facility: 'CONSTRUCTION', message: 'Ergonomic risk — repetitive motion detected' },
  { color: 'red', facility: 'METALS', message: 'HARD STOP TRIGGERED — Machine halted in 0.8s' },
];

// Feature grid items
const FEATURES_GRID = [
  {
    icon: '🎯',
    title: 'SIF Prevention',
    desc: 'Detect serious injury and fatality risks the moment they emerge, with AI alerts reaching your safety team in under two seconds.',
  },
  {
    icon: '📹',
    title: 'AI Coaching Clips',
    desc: 'Automatically generate short video clips of near-miss events and policy violations to use in daily toolbox talks and training.',
  },
  {
    icon: '📊',
    title: 'Democratic Safety',
    desc: 'Give every worker — not just managers — access to real-time safety intelligence through mobile dashboards built for the floor.',
  },
  {
    icon: '🦺',
    title: 'PPE Compliance',
    desc: 'Verify hard hat, vest, gloves, and eyewear usage across every camera zone with automated compliance scoring and shift-level reporting.',
  },
  {
    icon: '🧭',
    title: 'FARO Demos',
    desc: 'Run immersive safety scenario walkthroughs using 3D spatial data overlaid with live incident history from your facility.',
  },
  {
    icon: '📱',
    title: 'Mobile App',
    desc: 'Full safety command center in your pocket — review alerts, acknowledge incidents, and coach workers from anywhere on site.',
  },
  {
    icon: '🔗',
    title: 'EHS Integrations',
    desc: 'Connect with Intelex, Cority, SAP EHS, and 50+ platforms via pre-built connectors so safety data flows without manual entry.',
  },
  {
    icon: '🔒',
    title: 'Privacy Pod',
    desc: 'Anonymize worker identities by default with on-device blurring, ensuring compliance with GDPR, CCPA, and internal privacy policies.',
  },
  {
    icon: '⚡',
    title: 'Edge Processing',
    desc: 'All inference runs on-device at the camera. No footage ever leaves your facility — sub-one-second detection with zero cloud latency.',
  },
];

// Cameras & live streaming — reference deployment guidance (not vendor-specific)
const CAMERA_DEPLOYMENT = [
  {
    title: 'Industrial IP cameras',
    description:
      'ONVIF Profile S / T fixed domes and bullets — the same estate most plants already run on PoE+ switches.',
    chips: ['PoE+', 'IP66+ outdoors', 'true WDR'],
  },
  {
    title: 'PTZ & multi-imager',
    description:
      'Yards, docks, and long aisles where one static FOV is not enough. Map presets to exclusion zones for faster triage.',
    chips: ['Preset ↔ zone', 'Tour schedules'],
  },
  {
    title: 'Existing NVR / VMS',
    description:
      'Pull sub-streams or direct camera RTSP where policy allows — no requirement to rip out Genetec, Milestone, or Exacq.',
    chips: ['RTSP URL', 'Dedicated VLAN'],
  },
] as const;

const LIVE_STREAM_SPECS = [
  {
    icon: Video,
    label: 'Ingest',
    value: 'RTSP over TCP (UDP fallback) · ONVIF discovery optional',
  },
  {
    icon: MonitorPlay,
    label: 'Encoding',
    value: 'H.264 Baseline/Main or H.265 — 1080p @ 15–30 fps typical for analytics',
  },
  {
    icon: Radio,
    label: 'Timing',
    value: 'Keyframe / GOP every 2–4 s · sub-second glass-to-glass on edge',
  },
  {
    icon: Wifi,
    label: 'Bandwidth',
    value: '~2–5 Mbps per 1080p25 stream (H.265 toward the lower end)',
  },
  {
    icon: Server,
    label: 'Edge appliance',
    value: 'x64 or Jetson-class GPU · local retention & clip export only',
  },
  {
    icon: ShieldCheck,
    label: 'Data handling',
    value: 'Inference on-prem · optional cloud for metadata-only dashboards',
  },
] as const;

const COMPANY_CONTACT = {
  email: 'sales@aivisionmonitor',
  hq: 'Remote-first · field teams US & EU',
  hours: 'Sales & solutions: Mon–Fri, 8am–6pm local',
} as const;

/** Local HD assets — wall / pillar mounted IP cameras for the Resources gallery */
const WALL_CAMERA_GALLERY = [
  {
    src: '/images/cameras/construction-site-cctv.jpg',
    alt: 'CCTV camera operating at a construction site, mounted on exterior structure for site monitoring.',
    title: 'Construction site CCTV',
    subtitle: 'Wall-mounted surveillance used for workforce safety, productivity tracking, and perimeter awareness.',
    credit: 'Provided by client',
  },
  {
    src: '/images/cameras/ezviz-h8x.avif',
    alt: 'Ezviz H8x surveillance camera mounted for site monitoring.',
    title: 'EZVIZ H8x',
    subtitle: 'Second camera slot updated with your provided wall-mount surveillance image.',
    credit: 'Provided by client',
  },
  {
    src: '/images/cameras/mount-axis-stone-pillar.jpg',
    alt: 'White Axis network bullet camera on a travertine stone pillar with articulating arm.',
    title: 'Modern façade / lobby',
    subtitle: 'Low-profile IP bullet on stone or metal — common for entries, canopies, and campus walkways.',
    credit: 'Pexels',
  },
] as const;

// Hero clip (local); playback skips first 10s and last 5s, then loops that window
const HERO_BACKDROP_VIDEO = '/videos/hero-backdrop.mp4';
const HERO_TRIM_START_SEC = 10;
const HERO_TRIM_END_SEC = 5;

function HeroTrimmedBackdrop({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    const t0 = HERO_TRIM_START_SEC;
    const tail = HERO_TRIM_END_SEC;

    const onLoadedMetadata = () => {
      const dur = v.duration;
      if (!Number.isFinite(dur) || dur <= t0 + tail + 0.25) {
        v.loop = true;
        void v.play().catch(() => {});
        return;
      }
      v.loop = false;
      v.currentTime = t0;
      void v.play().catch(() => {});
    };

    const onTimeUpdate = () => {
      const dur = v.duration;
      if (!Number.isFinite(dur) || dur <= t0 + tail + 0.25) return;
      const end = dur - tail;
      if (v.currentTime >= end - 0.06) {
        v.currentTime = t0;
      }
    };

    const onEnded = () => {
      const dur = v.duration;
      if (Number.isFinite(dur) && dur > t0 + tail + 0.25) {
        v.currentTime = t0;
        void v.play().catch(() => {});
      }
    };

    v.defaultMuted = true;
    v.muted = true;
    v.addEventListener('loadedmetadata', onLoadedMetadata);
    v.addEventListener('timeupdate', onTimeUpdate);
    v.addEventListener('ended', onEnded);

    return () => {
      v.removeEventListener('loadedmetadata', onLoadedMetadata);
      v.removeEventListener('timeupdate', onTimeUpdate);
      v.removeEventListener('ended', onEnded);
      v.loop = false;
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      playsInline
      preload="auto"
      className={className}
    />
  );
}

// Muted industry clip — explicit play() handles browsers that ignore autoplay until ready
function IndustryPreviewVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.defaultMuted = true;
    el.muted = true;

    const tryPlay = () => {
      void el.play().catch(() => {
        /* blocked or no data yet — retried on events below */
      });
    };

    tryPlay();
    el.addEventListener('loadeddata', tryPlay);
    el.addEventListener('canplay', tryPlay);

    const onVis = () => {
      if (document.visibilityState === 'visible') tryPlay();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      el.removeEventListener('loadeddata', tryPlay);
      el.removeEventListener('canplay', tryPlay);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      tabIndex={-1}
      className="pointer-events-none h-full w-full select-none object-cover"
    />
  );
}

// Scrolling ticker — CSS keyframes (avoids React setState every frame)
function ScrollingTicker() {
  const tickerItems = [...DETECTION_FEED, ...DETECTION_FEED];

  return (
    <div className="pointer-events-none w-full overflow-hidden border-y border-white/5 bg-slate-950/80 backdrop-blur-md">
      <div className="flex w-max animate-detection-ticker gap-10 whitespace-nowrap px-8 py-3.5">
        {tickerItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 min-w-max">
            <div
              className={`w-2 h-2 rounded-full ${
                item.color === 'green'
                  ? 'bg-emerald-500'
                  : item.color === 'red'
                  ? 'bg-red-500'
                  : 'bg-yellow-500'
              }`}
            />
            <span className="text-xs font-mono text-slate-300">{item.facility}</span>
            <span className="text-xs text-slate-400">—</span>
            <span className="text-xs text-slate-300">{item.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Animated counters
function AnimatedCounter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const increment = target / 100;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 30);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div className="text-center">
      <div className="font-mono text-5xl font-bold text-[#00e6a8]">
        {count}
        {target >= 50 ? '+' : ''}
      </div>
      <div className="mt-2 text-[13px] text-[#94a3b8]">{label}</div>
    </div>
  );
}

export default function AivisionmonitorPage() {
  const [selectedIndustry, setSelectedIndustry] = useState('warehousing');

  const industryKeys = Object.keys(INDUSTRIES) as Array<keyof typeof INDUSTRIES>;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/10 bg-slate-950/75 shadow-[0_1px_0_0_rgb(255_255_255/0.04)] backdrop-blur-2xl supports-[backdrop-filter]:bg-slate-950/65">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-lg outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400/60"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/30 ring-1 ring-white/20">
              <Shield className="h-5 w-5 text-slate-950" aria-hidden />
            </div>
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-sm font-semibold tracking-tight text-white">AI Vision Monitor</span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-cyan-400/90">AI Monitor</span>
            </div>
          </a>
          <nav
            className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.03] p-1 md:flex"
            aria-label="Primary"
          >
            {(
              [
                ['#industries', 'Industries'],
                ['#platform', 'Platform'],
                ['#resources', 'Resources'],
                ['#blogs', 'Blogs'],
                ['#metrics', 'Results'],
                ['#capabilities', 'Product'],
                ['#contact-form', 'Contact'],
              ] as const
            ).map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <details className="group relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-center rounded-full border border-white/10 bg-white/5 p-2.5 text-slate-200 transition hover:border-cyan-500/35 hover:bg-white/10 [&::-webkit-details-marker]:hidden">
                <span className="sr-only">Open menu</span>
                <Menu className="h-5 w-5" aria-hidden />
              </summary>
              <div className="absolute right-0 top-full z-[110] mt-2 w-56 origin-top-right rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl">
                {(
                  [
                    ['#industries', 'Industries'],
                    ['#platform', 'Platform'],
                    ['#resources', 'Resources'],
                    ['#blogs', 'Blogs'],
                    ['#metrics', 'Results'],
                    ['#capabilities', 'Product'],
                    ['#contact-form', 'Contact'],
                  ] as const
                ).map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </details>
            <a
              href="/login"
              className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:bg-white/10 sm:inline-flex"
            >
              Sign in
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 ring-1 ring-white/20 transition hover:from-cyan-300 hover:to-cyan-400"
            >
              Book demo
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </header>

      <main className="relative isolate w-full bg-slate-950">
        {/* —— Hero: split layout + framed preview —— */}
        <section className="relative z-0 min-h-[100dvh] overflow-hidden pt-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(34,211,238,0.18),transparent)]" />
          <div className="pointer-events-none absolute inset-0 bg-slate-950">
            <HeroTrimmedBackdrop
              src={HERO_BACKDROP_VIDEO}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.35]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/92 to-slate-950" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.4]">
            <svg className="h-full w-full" aria-hidden>
              <defs>
                <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgb(148 163 184 / 0.12)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl flex-col justify-center px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="pointer-events-auto text-center lg:col-span-6 lg:text-left">
                <span className="mb-3 inline-block rounded-[20px] border border-[#00c48c55] bg-[#00c48c22] px-[10px] py-[3px] text-[11px] font-medium uppercase tracking-[0.07em] text-[#00e6a8]">
                  AI-Powered Safety Platform
                </span>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[3.35rem] xl:leading-[1.08]">
                  AI that sees the risks{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                    before they become incidents
                  </span>
                </h1>
                <p className="mx-auto mt-5 max-w-[520px] text-pretty text-base leading-[1.7] text-[#94a3b8] lg:mx-0">
                  Edge computer vision built for PPE compliance, incident prevention, and machine safety — processing
                  in real time, entirely on-premise, with no cloud dependency.
                </p>
                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-7 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-400"
                  >
                    <Play className="h-5 w-5 shrink-0 fill-slate-950 text-slate-950" aria-hidden />
                    Request a demo
                  </a>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:border-cyan-400/40 hover:bg-white/10"
                  >
                    Contact sales
                    <ArrowRight className="h-4 w-4 opacity-80" aria-hidden />
                  </a>
                </div>
                <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-white/10 pt-8 text-center sm:max-w-none sm:text-left lg:mx-0">
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-wider text-[#94a3b8]">Latency</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-[#00e6a8]">&lt;1s</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-wider text-[#94a3b8]">Models</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-[#00e6a8]">50+</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-semibold uppercase tracking-wider text-[#94a3b8]">Deploy</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold text-[#00e6a8]">Edge</dd>
                  </div>
                </dl>
              </div>

              <div className="pointer-events-none relative lg:col-span-6">
                <div className="relative mx-auto max-w-lg lg:mx-0 lg:max-w-none">
                  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-transparent to-teal-500/10 blur-2xl" />
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-2 shadow-2xl shadow-black/50 ring-1 ring-cyan-500/10 backdrop-blur-xl">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
                    <div className="relative flex items-center justify-between rounded-xl bg-slate-950/90 px-3 py-2 ring-1 ring-white/10">
                      <div className="flex items-center gap-2">
                        <Video className="h-3.5 w-3.5 text-cyan-400/90" aria-hidden />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Live stream
                        </span>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/20">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        Online
                      </span>
                    </div>
                    <div className="relative mt-2 aspect-video overflow-hidden rounded-xl bg-slate-950 ring-1 ring-white/10">
                      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20" />
                      <HeroTrimmedBackdrop
                        src={HERO_BACKDROP_VIDEO}
                        className="h-full w-full object-cover opacity-95"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-1">
                      {['RTSP / ONVIF', 'H.265', '1080p30', '<1s edge'].map(tag => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-2 px-1 text-center text-[11px] leading-relaxed text-slate-500">
                      Representative feed — production uses your camera URLs, VLANs, and retention policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* —— Industries —— */}
        <section
          id="industries"
          className="relative z-10 border-t border-white/5 bg-gradient-to-b from-slate-900/40 to-slate-950 py-20 sm:py-24"
        >
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center lg:mx-0 lg:mb-14 lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Industries</p>
              <h2 className="mt-[72px] text-3xl font-bold tracking-[-0.02em] text-white sm:text-[32px]">
                Built for your operations
              </h2>
              <div className="mt-[10px] mb-6 h-[2px] w-8 rounded-[2px] bg-[#00e6a8]" />
              <p className="mt-3 text-slate-400">
                Pick a vertical to preview how AI Vision Monitor maps to your floor, dock, or line.
              </p>
            </div>

            <div
              className="relative z-30 mb-10 flex flex-wrap justify-center gap-2 rounded-2xl border border-white/5 bg-slate-950/50 p-2 backdrop-blur-sm sm:justify-start lg:p-1.5"
              role="tablist"
              aria-label="Industry"
            >
              {industryKeys.map(key => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selectedIndustry === key}
                  onClick={() => setSelectedIndustry(key)}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all sm:rounded-full sm:px-4 ${
                    selectedIndustry === key
                      ? 'bg-gradient-to-b from-cyan-500/25 to-cyan-600/10 text-white shadow-inner shadow-cyan-500/10 ring-1 ring-cyan-400/40'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <span className="text-lg leading-none">{INDUSTRIES[key].icon}</span>
                  {INDUSTRIES[key].name}
                </button>
              ))}
            </div>

            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 shadow-xl ring-1 ring-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="aspect-video">
                  <IndustryPreviewVideo
                    key={selectedIndustry}
                    src={INDUSTRIES[selectedIndustry as keyof typeof INDUSTRIES].video}
                  />
                </div>
              </div>

              <div className="animate-fade-in rounded-2xl border border-white/10 bg-slate-900/30 p-6 shadow-inner ring-1 ring-white/5 sm:p-8">
                <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-cyan-400/90">
                  {INDUSTRIES[selectedIndustry as keyof typeof INDUSTRIES].name} — detection pack
                </h3>
                <ul className="space-y-3.5">
                  {INDUSTRIES[selectedIndustry as keyof typeof INDUSTRIES].features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 rounded-lg border border-transparent py-0.5 text-slate-200 transition-colors hover:border-white/5 hover:bg-white/[0.03]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-xs font-bold text-cyan-300">
                        {feature.substring(0, 1)}
                      </span>
                      <span className="text-[15px] leading-snug text-slate-300">{feature.substring(1)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* —— Platform —— */}
        <section id="platform" className="relative border-t border-white/5 py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(34,211,238,0.08),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">How it works</p>
              <h2 className="mt-[72px] text-3xl font-bold tracking-[-0.02em] text-white sm:text-[32px]">
                From pixels to action
              </h2>
              <div className="mx-auto mb-6 mt-[10px] h-[2px] w-8 rounded-[2px] bg-[#00e6a8]" />
              <p className="mt-3 text-pretty text-slate-400">
                Ingest RTSP / ONVIF streams on your VLAN, run models on the edge appliance, then route alerts to SMS,
                Slack, or your EHS stack — no rip-and-replace of cameras.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {(
                [
                  {
                    step: '01',
                    Icon: Eye,
                    title: 'See',
                    desc: '24/7 ingest from fixed, PTZ, and NVR-forwarded sub-streams with health checks per channel.',
                  },
                  {
                    step: '02',
                    Icon: Brain,
                    title: 'Reason',
                    desc: '50+ detection heads with evidence frames, confidence thresholds, and zone-aware policies.',
                  },
                  {
                    step: '03',
                    Icon: Zap,
                    title: 'Act',
                    desc: 'PagerDuty-style escalation, coaching MP4s, CMMS / SAP hooks, and certified hard-stop relays.',
                  },
                ] as const
              ).map((item, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/80 to-slate-950/80 p-8 shadow-lg ring-1 ring-white/5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-500/30 hover:shadow-cyan-500/10"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl transition group-hover:bg-cyan-400/15" />
                  <span className="relative mb-4 font-mono text-xs font-semibold tracking-widest text-cyan-400/70">
                    {item.step}
                  </span>
                  <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                    <item.Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="relative mb-3 text-xl font-bold text-white">{item.title}</h3>
                  <p className="relative text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* —— Resources: cameras & live streaming —— */}
        <section
          id="resources"
          className="relative scroll-mt-20 border-t border-white/5 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950 py-20 sm:py-28"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_20%,rgba(45,212,191,0.06),transparent)]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Resources</p>
              <h2 className="mt-[72px] text-3xl font-bold tracking-[-0.02em] text-white sm:text-[32px]">
                Cameras & live streaming that ship to production
              </h2>
              <div className="mt-[10px] mb-6 h-[2px] w-8 rounded-[2px] bg-[#00e6a8]" />
              <p className="mt-4 text-pretty text-slate-400">
                Use the IP cameras you already buy from Axis, Bosch, Hanwha, Hikvision, or Uniview — we care about
                standards (ONVIF, RTSP, codecs), not a single SKU. Below is what our field teams validate on every
                rollout.
              </p>
            </div>

            <div className="mb-12">
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">Reference wall installs</h3>
                <p className="text-xs text-slate-500">High-resolution stills — typical mounting patterns we see in production.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {WALL_CAMERA_GALLERY.map(item => (
                  <figure
                    key={item.src}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 shadow-lg ring-1 ring-white/5 transition duration-300 hover:border-cyan-500/25 hover:shadow-cyan-500/10"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                    </div>
                    <figcaption className="border-t border-white/10 bg-slate-950/60 px-4 py-3.5 sm:px-5 sm:py-4">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.subtitle}</p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-wider text-slate-600">{item.credit}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mb-10 grid gap-4 lg:grid-cols-12 lg:gap-5">
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/40 p-6 ring-1 ring-white/5 backdrop-blur-sm sm:p-8 lg:col-span-5">
                <div>
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-100">
                    <Camera className="h-3.5 w-3.5 text-cyan-400" aria-hidden />
                    Camera estate
                  </div>
                  <ul className="space-y-5">
                    {CAMERA_DEPLOYMENT.map(row => (
                      <li key={row.title} className="border-b border-white/5 pb-5 last:border-0 last:pb-0">
                        <p className="font-semibold text-white">{row.title}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{row.description}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {row.chips.map(c => (
                            <span
                              key={c}
                              className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-300"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {LIVE_STREAM_SPECS.map(({ icon: SpecIcon, label, value }) => (
                  <div
                    key={label}
                    className="group flex gap-4 rounded-2xl border border-white/10 bg-slate-950/50 p-5 ring-1 ring-white/5 transition hover:border-cyan-500/25 hover:ring-cyan-500/10 sm:p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-slate-800/80 to-slate-900/80 text-cyan-300 transition group-hover:border-cyan-500/30 group-hover:text-cyan-200">
                      <SpecIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{label}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="blogs" className="mb-10 scroll-mt-24 rounded-3xl border border-white/10 bg-slate-950/40 p-6 ring-1 ring-white/5 sm:p-8">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Blogs</p>
                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">Latest from AI Vision Monitor</h3>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  'How AI vision improves workforce productivity safely',
                  'Cold storage monitoring best practices with edge AI',
                  'Chemical facility incident prevention playbook',
                ].map(title => (
                  <a
                    key={title}
                    href="#contact-form"
                    className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 text-sm text-slate-300 transition hover:border-cyan-500/30 hover:text-white"
                  >
                    <p className="font-medium">{title}</p>
                    <p className="mt-2 text-xs text-slate-500">Read article</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-slate-900/80 p-6 ring-1 ring-cyan-500/10 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
                    <Cpu className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Streaming pipeline</h3>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-400">
                      Camera → PoE switch → edge appliance (Aivisionmonitor Core) → operator dashboards & webhooks. TLS
                      optional on metadata APIs; video never leaves your boundary unless you opt in to clip export.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1 font-mono text-[11px] text-slate-500 lg:justify-end">
                  {(['CAM', 'RTSP', 'EDGE', 'ALERT', 'EHS'] as const).map((step, i, arr) => (
                    <span key={step} className="inline-flex items-center gap-1">
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-cyan-200/90">
                        {step}
                      </span>
                      {i < arr.length - 1 ? (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-600" aria-hidden />
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ScrollingTicker />

        {/* —— Metrics & proof —— */}
        <section id="metrics" className="border-t border-white/5 bg-slate-900/30 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Proof</p>
              <h2 className="mt-[72px] text-3xl font-bold tracking-[-0.02em] text-white sm:text-[32px]">
                Trusted at scale
              </h2>
              <div className="mx-auto mb-6 mt-[10px] h-[2px] w-8 rounded-[2px] bg-[#00e6a8]" />
              <p className="mt-4 text-pretty text-slate-400">
                SOC 2 Type II in progress · GDPR-ready processing options · uptime SLA on managed edge clusters.
              </p>
            </div>

            <div className="mb-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 ring-1 ring-white/5 sm:p-8">
                <AnimatedCounter target={1000} label="Sites protected" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 ring-1 ring-white/5 sm:p-8">
                <AnimatedCounter target={50} label="Detection categories" />
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 text-center ring-1 ring-white/5 sm:p-8">
                <div className="font-mono text-4xl font-bold text-[#00e6a8] sm:text-5xl">&lt;1</div>
                <div className="mt-2 text-[13px] font-medium text-[#94a3b8]">sec response</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 text-center ring-1 ring-white/5 sm:p-8">
                <div className="font-mono text-4xl font-bold text-[#00e6a8] sm:text-5xl">99%</div>
                <div className="mt-2 text-[13px] font-medium text-[#94a3b8]">data stays on-site</div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  quote: '“AI Vision Monitor reduced our incident rate by 67% in the first year.”',
                  company: 'Global Manufacturing Corp',
                  role: 'VP EHS',
                },
                {
                  quote: '“The AI coaching clips have transformed our safety culture.”',
                  company: 'Logistics International',
                  role: 'Director of Operations',
                },
                {
                  quote: '“Real-time detection saved us from multiple near-miss disasters.”',
                  company: 'Cold Chain Solutions',
                  role: 'Head of Safety',
                },
              ].map((t, idx) => (
                <blockquote
                  key={idx}
                  className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/50 p-6 ring-1 ring-white/5"
                >
                  <p className="flex-1 text-sm leading-relaxed text-[#cbd5e1]">{t.quote}</p>
                  <footer className="mt-4 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400/90">{t.company}</p>
                    <p className="mt-1 text-xs text-slate-500">{t.role}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* —— Capabilities —— */}
        <section id="capabilities" className="border-t border-white/5 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Capabilities</p>
              <h2 className="mt-[72px] text-3xl font-bold tracking-[-0.02em] text-white sm:text-[32px]">
                Everything your safety team needs
              </h2>
              <div className="mx-auto mb-6 mt-[10px] h-[2px] w-8 rounded-[2px] bg-[#00e6a8]" />
              <p className="mt-4 text-pretty text-slate-400">
                Mix and match models per site — roll out high-risk lines first, then expand to the yard and docks
                without re-architecting ingest.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES_GRID.map((feature, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/50 to-slate-950/40 p-6 ring-1 ring-white/5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-500/25 hover:shadow-lg hover:shadow-cyan-500/5"
                >
                  <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-cyan-500/5 blur-2xl transition group-hover:bg-cyan-400/10" />
                  <div className="relative mb-3 text-3xl transition-transform duration-300 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h3 className="relative mb-0 text-[14px] font-semibold text-[#e2e8f0]">{feature.title}</h3>
                  <p className="relative mt-[6px] text-[13px] font-normal leading-[1.6] text-[#64748b]">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* —— Contact & CTA —— */}
        <section id="contact" className="relative overflow-hidden border-t border-white/5 py-24 sm:py-28">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <svg className="h-full w-full" aria-hidden>
              <defs>
                <pattern id="contact-grid" width="56" height="56" patternUnits="userSpaceOnUse">
                  <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgb(148 163 184 / 0.15)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#contact-grid)" />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center lg:mx-0 lg:mb-14 lg:max-w-xl lg:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">Get in touch</p>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Zero incidents is not a dream.{' '}
                <span className="bg-gradient-to-r from-cyan-300 to-teal-400 bg-clip-text text-transparent">
                  It&apos;s a decision
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty text-slate-400 lg:mx-0">
                Book a walkthrough or send a note — we&apos;ll map your camera footprint, VLANs, retention, and rollout
                plan. Typical pilot: 10–40 channels in 4–6 weeks.
              </p>
              <div className="mx-auto mt-6 flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:flex-wrap sm:justify-center lg:mx-0 lg:justify-start">
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200 transition hover:border-cyan-500/35 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-cyan-400/90" aria-hidden />
                  {COMPANY_CONTACT.email}
                </a>
                <span className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400/90" aria-hidden />
                  {COMPANY_CONTACT.hq}
                </span>
              </div>
              <p className="mx-auto mt-3 max-w-lg text-center text-xs text-slate-500 lg:mx-0 lg:text-left">
                {COMPANY_CONTACT.hours}
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-500 px-8 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
                >
                  Open contact form
                </a>
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10"
                >
                  Message the team
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </a>
              </div>
            </div>

            <div className="mx-auto mt-14 grid max-w-3xl gap-10 lg:mx-0 lg:max-w-none lg:grid-cols-5 lg:items-start lg:gap-12">
              <ul className="space-y-4 text-sm text-slate-400 lg:col-span-2">
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>Typical reply within <strong className="text-slate-200">one business day</strong>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>Under NDA on request — share only what you&apos;re comfortable with.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>Edge-first architecture: your footage stays under your control.</span>
                </li>
              </ul>
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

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
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Roadmap</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Pricing</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Changelog</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">API Docs</a>
              <a href="#contact-form" className="block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Status Page</a>
            </nav>

            <nav aria-label="Company links">
              <p className="mb-[14px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00e6a8]">Company</p>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">About Us</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Blog</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Careers</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Press Kit</a>
              <a href="#contact-form" className="block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Contact Sales</a>
            </nav>

            <nav aria-label="Legal links">
              <p className="mb-[14px] text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00e6a8]">Legal</p>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Privacy Policy</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Terms of Use</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Cookie Settings</a>
              <a href="#contact-form" className="mb-[9px] block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">Security</a>
              <a href="#contact-form" className="block text-[13px] text-[#64748b] transition-colors hover:text-[#94a3b8]">GDPR Compliance</a>
            </nav>
          </div>

          <div className="mt-10 border-t border-[#1e2530]" />

          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-[11px] text-[#334155]">© 2026 AI Vision Monitor All rights reserved.</p>
            <div className="flex items-center gap-2">
              {[
                { href: '#contact-form', label: 'LinkedIn', Icon: Linkedin },
                { href: '#contact-form', label: 'X / Twitter', Icon: Twitter },
                { href: '#contact-form', label: 'YouTube', Icon: Youtube },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-[#1e2530] bg-[#0d1117] text-[#475569] transition-colors hover:text-[#94a3b8]"
                >
                  <Icon className="h-[13px] w-[13px]" strokeWidth={1.8} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
