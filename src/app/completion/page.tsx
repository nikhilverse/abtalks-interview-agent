'use client';

import Link from 'next/link';
import { Sparkles, Trophy, ArrowRight, BarChart3, RotateCcw } from 'lucide-react';

export default function CompletionPage() {
  return (
    <div className="max-w-2xl mx-auto py-12 text-center space-y-8">
      <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-500 to-blue-600 p-0.5 mx-auto shadow-2xl shadow-amber-500/20">
        <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center">
          <Trophy className="w-10 h-10 text-amber-400 animate-bounce" />
        </div>
      </div>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interview Session Completed</span>
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Technical Interview Concluded</h1>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Your adaptive interview responses and evidence consistency have been calculated across all 7 cohort competencies.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          href="/report"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-bold text-xs shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
        >
          <BarChart3 className="w-4 h-4" />
          <span>View Engineering Readiness Report</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/replay"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl glass-panel border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 font-semibold text-xs transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4 text-slate-400" />
          <span>Inspect Interview Replay</span>
        </Link>
      </div>
    </div>
  );
}
