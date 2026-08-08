'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, CheckCircle2, AlertTriangle, BookOpen, ArrowRight, ShieldCheck, 
  RotateCcw, Download, Share2, Award 
} from 'lucide-react';
import RadarChart from '@/components/RadarChart';

export default function EngineeringReadinessReportPage() {
  const [report, setReport] = useState<any>({
    overall_readiness_score: 84,
    competency_scores: {
      RAG: 88,
      'Vector Databases': 84,
      'Agentic AI': 78,
      MCP: 86,
      'AI Deployment': 76,
      'Production Systems': 78,
      'Engineering Judgment': 82,
      Communication: 85
    },
    strengths: [
      'Strong conceptual and practical understanding of hybrid search (BM25 + Dense vector embeddings).',
      'Demonstrated high engineering judgment introducing Cohere cross-encoder reranker to improve context precision.',
      'Clear verified evidence building custom TypeScript MCP servers.'
    ],
    weaknesses: [
      'Could improve precision on RAGAS framework benchmarking (Context Recall vs Context Precision).',
      'Limited discussion on tuning pgvector HNSW m and ef_construction parameters.'
    ],
    evidence_summary: [
      'Verified RAG Knowledge Assistant project README detailing 512-token chunking strategy.',
      'Verified MCP Productivity Agent documentation with standard JSON-RPC 2.0 tool endpoints.'
    ],
    recommended_learning: [
      'Study RAGAS evaluation benchmarking (Recall@K, Precision@K, Faithfulness).',
      'Review pgvector index memory tuning for production PostgreSQL databases.',
      'Implement Redis semantic caching to optimize Gemini LLM inference costs.'
    ]
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const sid = localStorage.getItem('last_session_id') || 'session-demo';
      fetch(`/api/report/${sid}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && data.report) {
            setReport(data.report);
          }
        })
        .catch(err => console.warn('[Report fetch warning]:', err));
    }
  }, []);

  const radarData = Object.entries(report.competency_scores || {}).map(([key, val]) => ({
    label: key,
    score: Number(val)
  }));

  return (
    <div className="space-y-8 py-4">
      {/* Header Banner */}
      <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>ABTalks Cohort Certified Engineering Readiness Report</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Engineering Readiness Report</h1>
          <p className="text-xs text-slate-400">
            Candidate: <strong className="text-slate-200">Alex Morgan</strong> • Evaluated on {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Overall Readiness</p>
            <p className="text-4xl font-extrabold text-amber-400">{report.overall_readiness_score} <span className="text-lg text-slate-500">/ 100</span></p>
          </div>
          <Link
            href="/replay"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>View Interview Replay</span>
          </Link>
        </div>
      </div>

      {/* Competency Radar & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Chart Card */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 flex flex-col items-center justify-center bg-slate-950/80">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider text-center">
            8-Axis Engineering Competency Radar
          </h3>
          <RadarChart data={radarData} size={340} />
        </div>

        {/* Detailed Competency List */}
        <div className="lg:col-span-6 glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 bg-slate-950/80">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider border-b border-slate-800 pb-2">
            Competency Scores Breakdown
          </h3>

          <div className="space-y-3">
            {Object.entries(report.competency_scores || {}).map(([topic, score]: [string, any], idx: number) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">{topic}</span>
                  <span className="font-extrabold text-amber-400">{score}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-amber-400 h-full rounded-full"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3 bg-slate-950/60">
          <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Verified Engineering Strengths</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {report.strengths.map((str: string, i: number) => (
              <li key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 leading-relaxed flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3 bg-slate-950/60">
          <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400" />
            <span>Identified Engineering Gaps</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {report.weaknesses.map((wk: string, i: number) => (
              <li key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 leading-relaxed flex items-start gap-2">
                <span className="text-rose-400 font-bold">•</span>
                <span>{wk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommended Learning Roadmap */}
      <section className="glass-panel rounded-3xl p-6 border border-amber-500/30 space-y-4 bg-slate-950/90">
        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <span>Recommended Post-Cohort Learning Roadmap</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {report.recommended_learning.map((rec: string, idx: number) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Target Step 0{idx + 1}</span>
              <p className="text-xs text-slate-200 leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
