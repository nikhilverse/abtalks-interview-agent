'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, AlertTriangle, Layers, GitBranch, Cpu, Code2 } from 'lucide-react';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';

export default function CandidateProfilePage() {
  const [candidate, setCandidate] = useState<any>(DEMO_CANDIDATE);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('candidate_data');
      if (stored) {
        try { setCandidate(JSON.parse(stored)); } catch (e) {}
      }
    }
  }, []);

  return (
    <div className="space-y-8 py-4">
      {/* Profile Header */}
      <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/20">
              Verified Candidate Profile
            </span>
            <span className="text-xs text-slate-400">Cohort 31-Day AI Engineering</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">{candidate.name}</h1>
          <p className="text-xs text-slate-300 flex items-center gap-2">
            <span>Target Role: <strong className="text-blue-400">{candidate.target_role}</strong></span>
            <span>•</span>
            <span>{candidate.experience_level}</span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">AI Readiness Score</p>
            <p className="text-3xl font-extrabold text-amber-400">{candidate.readiness_score} / 100</p>
          </div>
          <Link
            href="/setup"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
          >
            <span>Proceed to Interview Setup</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Projects & Evidence Evidence Bar */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Code2 className="w-5 h-5 text-amber-400" />
            <span>Candidate Projects & Document Evidence</span>
          </h2>
          <span className="text-xs text-slate-400">{candidate.projects.length} Projects Analyzed</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {candidate.projects.map((proj: any, idx: number) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3 glass-card-hover">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{proj.name}</h3>
                <Layers className="w-4 h-4 text-blue-400" />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{proj.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {proj.tech_stack.map((t: string, i: number) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Journey Visualization */}
      <section className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-blue-400" />
          <span>Learning Journey Mapping</span>
        </h2>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[600px] flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-center min-w-[120px]">
              <p className="text-[10px] text-amber-400 font-bold uppercase">Learning Topic</p>
              <p className="font-semibold text-slate-200">RAG & Vector Search</p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-center min-w-[140px]">
              <p className="text-[10px] text-blue-400 font-bold uppercase">Candidate Project</p>
              <p className="font-semibold text-slate-200">RAG Knowledge Assistant</p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-center min-w-[160px]">
              <p className="text-[10px] text-emerald-400 font-bold uppercase">Verified Evidence</p>
              <p className="font-semibold text-slate-200">512-chunk + Cohere Rerank</p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-center min-w-[120px]">
              <p className="text-[10px] text-amber-400 font-bold uppercase">Evaluated Skill</p>
              <p className="font-semibold text-slate-200">RAG (Advanced 88%)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <Cpu className="w-5 h-5 text-amber-400" />
          <span>Evaluated Skill Matrix</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {candidate.skills.map((skill: any, idx: number) => (
            <div key={idx} className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">{skill.topic.replace('_', ' ')}</h4>
                  <span className="text-[11px] text-blue-400 font-medium">{skill.proficiency_level}</span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-amber-400">{skill.confidence_percentage}%</span>
                  <p className="text-[10px] text-slate-500">Confidence</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] text-slate-400 font-medium">Verified Strengths:</p>
                <div className="flex flex-wrap gap-1">
                  {skill.strengths.map((str: string, i: number) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/30 text-emerald-300 border border-emerald-500/20 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {str}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] text-slate-400 font-medium">Identified Weakness / Gap:</p>
                <p className="text-[11px] text-rose-300/90 flex items-center gap-1.5 bg-rose-950/20 p-2 rounded-lg border border-rose-500/20">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>{skill.weaknesses[0]}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
