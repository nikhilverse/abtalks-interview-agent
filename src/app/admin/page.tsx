'use client';

import Link from 'next/link';
import { LayoutDashboard, Users, Award, AlertTriangle, CheckCircle2, BarChart3, ShieldCheck, Sparkles } from 'lucide-react';

export default function AdminDashboardPage() {
  const metrics = [
    { label: 'Total Cohort Interviews', value: '142', sub: '+18 this week', icon: Users, color: 'text-blue-400' },
    { label: 'Average Readiness Score', value: '79 / 100', sub: 'Target threshold: 75', icon: Award, color: 'text-amber-400' },
    { label: 'Interview Completion Rate', value: '94.2%', sub: 'High engagement', icon: CheckCircle2, color: 'text-emerald-400' },
    { label: 'Strongest Competency', value: 'Prompt Eng (91%)', sub: 'Top cohort score', icon: Sparkles, color: 'text-purple-400' }
  ];

  const recentCandidates = [
    { name: 'Alex Morgan', role: 'AI Engineer', score: 84, status: 'Verified Certified', date: '2026-08-08' },
    { name: 'Marcus Vance', role: 'RAG Systems Architect', score: 79, status: 'Verified Certified', date: '2026-08-08' },
    { name: 'Elena Rostova', role: 'Autonomous Agent Engineer', score: 88, status: 'Verified Certified', date: '2026-08-07' },
    { name: 'David Chen', role: 'AI Infrastructure Engineer', score: 73, status: 'Needs Review', date: '2026-08-07' }
  ];

  return (
    <div className="space-y-8 py-4">
      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-semibold mb-2">
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>ABTalks 31-Day Enterprise AI Cohort Admin</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Cohort Analytics & Admin Portal</h1>
          <p className="text-xs text-slate-400">Aggregate candidate readiness metrics, common weak areas, and candidate interview feed</p>
        </div>

        <span className="text-xs text-slate-400 flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Candidate PII Privacy Protected
        </span>
      </div>

      {/* Aggregate Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">{m.label}</span>
                <Icon className={`w-4 h-4 ${m.color}`} />
              </div>
              <p className="text-2xl font-extrabold text-white">{m.value}</p>
              <p className="text-[10px] text-slate-500">{m.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Common Weak Areas & Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3 bg-slate-950/80">
          <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <span>Top Cohort Knowledge Gaps</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>RAGAS Context Recall vs Precision Metrics</span>
              <span className="text-rose-400 font-bold">42% Gap</span>
            </li>
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>pgvector HNSW m & ef_construction Tuning</span>
              <span className="text-rose-400 font-bold">38% Gap</span>
            </li>
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>Multi-Agent LangGraph State Synchronization</span>
              <span className="text-rose-400 font-bold">31% Gap</span>
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3 bg-slate-950/80">
          <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Top Cohort Mastery Areas</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>Structured JSON Prompt Engineering</span>
              <span className="text-emerald-400 font-bold">91% Mastery</span>
            </li>
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>Hybrid Search (BM25 + Dense Vectors)</span>
              <span className="text-emerald-400 font-bold">86% Mastery</span>
            </li>
            <li className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <span>Model Context Protocol (MCP) Tool Servers</span>
              <span className="text-emerald-400 font-bold">84% Mastery</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Recent Candidate Interview Feed */}
      <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 bg-slate-950/80">
        <h3 className="text-base font-bold text-white tracking-tight">Recent Cohort Candidate Interviews</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Candidate Name</th>
                <th className="py-3 px-4">Target Role</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Readiness Score</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {recentCandidates.map((c, i) => (
                <tr key={i} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-4 px-4 font-bold text-white">{c.name}</td>
                  <td className="py-4 px-4 text-blue-400">{c.role}</td>
                  <td className="py-4 px-4 text-slate-400">{c.date}</td>
                  <td className="py-4 px-4 font-extrabold text-amber-400">{c.score} / 100</td>
                  <td className="py-4 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {c.status}
                    </span>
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
