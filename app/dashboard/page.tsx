'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Menu, Bell, Search, LogOut, Video, AlertTriangle, CheckCircle, Activity, Users, Settings } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated');
    const name = localStorage.getItem('userName');

    if (auth === 'true' && name) {
      setIsAuthenticated(true);
      setUserName(name);
    } else {
      router.push('/login');
    }
    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-pulse text-cyan-400">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/10 bg-slate-950/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="/dashboard" className="flex min-w-0 shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-lg shadow-cyan-500/30 ring-1 ring-white/20">
              <Shield className="h-5 w-5 text-slate-950" aria-hidden />
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">AI Vision Monitor</span>
          </a>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900/50 px-3 py-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search cameras..."
                className="bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
            </div>
            <button className="relative rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white">Welcome back, {userName}</h1>
            <p className="text-slate-400">Here&apos;s what&apos;s happening at your facilities today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Active Cameras</p>
                  <p className="mt-1 text-2xl font-bold text-white">247</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Video className="h-6 w-6" />
                </div>
              </div>
              <p className="mt-2 text-xs text-emerald-400">+12 this week</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Active Alerts</p>
                  <p className="mt-1 text-2xl font-bold text-white">3</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                  <AlertTriangle className="h-6 w-6" />
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-400">Requires attention</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">PPE Compliance</p>
                  <p className="mt-1 text-2xl font-bold text-white">94.2%</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <CheckCircle className="h-6 w-6" />
                </div>
              </div>
              <p className="mt-2 text-xs text-emerald-400">+2.1% from yesterday</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Workers On-site</p>
                  <p className="mt-1 text-2xl font-bold text-white">1,847</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                  <Users className="h-6 w-6" />
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-400">Across 12 facilities</p>
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Recent Alerts */}
            <div className="lg:col-span-2 rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">Recent Alerts</h2>
                <button className="text-sm text-cyan-400 hover:text-cyan-300">View all</button>
              </div>
              <div className="space-y-3">
                {[
                  { type: 'critical', message: 'PPE MISSING - Hard Hat', location: 'Manufacturing - Line 3', time: '2 min ago' },
                  { type: 'warning', message: 'Forklift speeding detected', location: 'Warehouse - Zone B', time: '15 min ago' },
                  { type: 'warning', message: 'Pedestrian in forklift lane', location: 'Cold Storage', time: '32 min ago' },
                  { type: 'resolved', message: 'Restricted zone breach cleared', location: 'Chemicals Bay', time: '1 hour ago' },
                ].map((alert, idx) => (
                  <div key={idx} className="flex items-center gap-4 rounded-lg border border-white/5 bg-slate-950/30 p-4">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                      alert.type === 'critical' ? 'bg-red-500/10 text-red-400' :
                      alert.type === 'warning' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      {alert.type === 'resolved' ? <CheckCircle className="h-5 w-5" /> : <AlertTriangle className="h-5 w-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{alert.message}</p>
                      <p className="text-xs text-slate-400">{alert.location}</p>
                    </div>
                    <p className="text-xs text-slate-500">{alert.time}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* System Status */}
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">System Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm text-slate-300">Edge Processing</span>
                  </div>
                  <span className="text-xs font-medium text-emerald-400">Operational</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Video className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm text-slate-300">Camera Streams</span>
                  </div>
                  <span className="text-xs font-medium text-emerald-400">247/250 Online</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm text-slate-300">AI Models</span>
                  </div>
                  <span className="text-xs font-medium text-emerald-400">All Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Bell className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm text-slate-300">Notifications</span>
                  </div>
                  <span className="text-xs font-medium text-yellow-400">3 Pending</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <button className="flex items-center gap-2 w-full rounded-lg border border-white/10 bg-white/5 p-3 text-sm text-slate-300 hover:bg-white/10 transition">
                  <Settings className="h-4 w-4" />
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}