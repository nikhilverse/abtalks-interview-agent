'use client';

import Link from 'next/link';
import { History, Sparkles, BarChart3, RotateCcw, Calendar, CheckCircle2 } from 'lucide-react';

export default function CandidateHistoryPage() {
  const historySessions = [
    {
      id: 'session-demo-001',
      date: '2026-08-08',
      mode: 'Cohort Interview',
      score: 84,
      questionsCount: 8,
      status: 'Completed'
    },
    {
      id: 'session-demo-002',
      date: '2026-08-05',
      mode: 'System Design',
      score: 78,
      questionsCount: 10,
      status: 'Completed'
    },
    {
      id: 'session-demo-003',
      date: '2026-08-01',
      mode: 'Technical Deep Dive',
      score: 81,
      questionsCount: 8,
      status: 'Completed'
    }
  ];

  return (
    <div className="space-y-8 py-4">
      <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold mb-2">
            <History className="w-3.5 h-3.5" />
            <span>Candidate Evaluation History</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Interview History & Progression</h1>
          <p className="text-xs text-slate-400">Track your technical readiness score progression across cohort interview sessions</p>
        </div>

        <Link
          href="/setup"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Start New Interview</span>
        </Link>
      </div>

      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 bg-slate-950/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Session ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Mode</th>
                <th className="py-3 px-4">Questions</th>
                <th className="py-3 px-4">Readiness Score</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {historySessions.map(s => (
                <tr key={s.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-4 px-4 font-mono text-slate-300">{s.id}</td>
                  <td className="py-4 px-4 text-slate-400 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" /> {s.date}
                  </td>
                  <td className="py-4 px-4 font-semibold text-white">{s.mode}</td>
                  <td className="py-4 px-4 text-slate-400">{s.questionsCount} questions</td>
                  <td className="py-4 px-4 font-extrabold text-amber-400 text-sm">{s.score} / 100</td>
                  <td className="py-4 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> {s.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <Link href="/report" className="px-3 py-1 rounded bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 text-[11px] font-semibold border border-blue-500/30">
                      Report
                    </Link>
                    <Link href="/replay" className="px-3 py-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 text-[11px] font-semibold border border-slate-700">
                      Replay
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
