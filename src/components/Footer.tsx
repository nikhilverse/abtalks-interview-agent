import Link from 'next/link';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950 py-10 mt-20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="font-semibold text-slate-200">ABTalks AI — Enterprise Technical Interview Agent</span>
        </div>
        <p className="text-slate-500">
          “Don’t just tell us what you learned. Show us what you understand.”
        </p>
        <div className="flex items-center gap-4 text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Enterprise Cohort Verified
          </span>
          <span>•</span>
          <Link href="/admin" className="hover:text-blue-400 transition-colors">Admin Portal</Link>
        </div>
      </div>
    </footer>
  );
}
