'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RotateCcw, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Sparkles, BarChart3 } from 'lucide-react';

export default function InterviewReplayPage() {
  const replayQuestions = [
    {
      qNum: 1,
      competency: 'RAG Architecture',
      difficulty: 3,
      question: 'In your RAG Knowledge Assistant project, you used a 512-token chunk size with 50-token overlap. Why did you choose this chunking strategy over dynamic semantic chunking?',
      answer: 'We chose 512 tokens with 50-token overlap because enterprise manual paragraphs fit well within 500 tokens. The 50-token overlap prevents sentence boundary truncation. We piped Top-20 vector search results through Cohere Cross-Encoder Reranker to yield Top-5 precise contexts.',
      assessment: 'CORRECT',
      score: 8.8,
      strong: 'Clear understanding of chunk size context bounds and cross-encoder reranking benefits.',
      improvement: 'Measure retrieval context precision using RAGAS evaluation framework.'
    },
    {
      qNum: 2,
      competency: 'Vector Databases',
      difficulty: 4,
      question: 'Your project notes compare Pinecone and pgvector. Why did you choose a managed vector database rather than extending PostgreSQL with pgvector?',
      answer: 'We selected Pinecone for initial launch to gain managed serverless index scaling and zero ops overhead. However, for tight relational data integrity and unified SQL filtering, pgvector on PostgreSQL is a strong alternative.',
      assessment: 'PARTIALLY CORRECT',
      score: 7.5,
      strong: 'Good contrast between managed serverless indexing vs unified SQL relational queries.',
      improvement: 'Discuss memory tuning parameters like HNSW m and ef_construction in pgvector.'
    },
    {
      qNum: 3,
      competency: 'Model Context Protocol (MCP)',
      difficulty: 4,
      question: 'Your documentation mentions implementing Model Context Protocol (MCP). How does your MCP server structure candidate resources and tool execution schemas?',
      answer: 'Our MCP server exposes resources like candidate profile URIs and tools like search_candidate_knowledge. All payloads adhere to JSON-RPC 2.0 specs.',
      assessment: 'CORRECT',
      score: 9.0,
      strong: 'Excellent adherence to MCP Host-Client-Server protocol standards.',
      improvement: 'Explore remote SSE transport authentication scoping.'
    }
  ];

  return (
    <div className="space-y-8 py-4">
      <div className="glass-panel rounded-3xl p-8 border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold mb-2">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Post-Interview Breakdown</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Interview Question Replay</h1>
          <p className="text-xs text-slate-400">Detailed question-by-question analysis and improvement recommendations</p>
        </div>

        <Link
          href="/report"
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white font-bold text-xs shadow-lg flex items-center gap-2"
        >
          <BarChart3 className="w-4 h-4" />
          <span>Back to Readiness Report</span>
        </Link>
      </div>

      <div className="space-y-6">
        {replayQuestions.map(item => (
          <div key={item.qNum} className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 bg-slate-950/80">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 font-bold text-xs flex items-center justify-center border border-blue-500/20">
                  Q{item.qNum}
                </span>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">{item.competency}</h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-amber-400">{item.score} / 10</span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded border ${
                  item.assessment === 'CORRECT' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}>
                  {item.assessment}
                </span>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Question Asked:</p>
                <p className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-medium mt-1">
                  {item.question}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-slate-500 uppercase font-semibold">Candidate Answer:</p>
                <p className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 text-slate-300 font-mono mt-1 leading-relaxed">
                  "{item.answer}"
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                  <p className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Strong Points
                  </p>
                  <p className="text-slate-300">{item.strong}</p>
                </div>

                <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-1">
                  <p className="text-[10px] font-bold text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Improvement Recommendation
                  </p>
                  <p className="text-slate-300">{item.improvement}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
