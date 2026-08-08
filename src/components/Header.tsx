'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Sparkles, Brain, Cpu, BarChart3, LayoutDashboard, History, FileText, Play } from 'lucide-react';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const loadDemoCandidate = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('candidate_id', DEMO_CANDIDATE.id);
      localStorage.setItem('candidate_name', DEMO_CANDIDATE.name);
      localStorage.setItem('candidate_data', JSON.stringify(DEMO_CANDIDATE));
      router.push('/profile');
    }
  };

  const navItems = [
    { href: '/onboarding', label: 'Onboarding', icon: Brain },
    { href: '/profile', label: 'Candidate Profile', icon: Sparkles },
    { href: '/setup', label: 'Interview Setup', icon: Cpu },
    { href: '/interview', label: 'Live Interview', icon: Play },
    { href: '/report', label: 'Readiness Report', icon: BarChart3 },
    { href: '/replay', label: 'Replay', icon: FileText },
    { href: '/history', label: 'History', icon: History },
    { href: '/admin', label: 'Cohort Admin', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-amber-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-white">ABTalks</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20">AI</span>
            </div>
            <p className="text-[10px] tracking-widest text-slate-400 font-medium uppercase">Interview Agent</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-500'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 1-Click Demo Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={loadDemoCandidate}
            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/20 to-blue-600/20 hover:from-amber-500/30 hover:to-blue-600/30 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center gap-2 shadow-sm transition-all"
            title="Instantly load pre-configured Alex Morgan candidate profile"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Load Demo Candidate</span>
          </button>
        </div>
      </div>
    </header>
  );
}
