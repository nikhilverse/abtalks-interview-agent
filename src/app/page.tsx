import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Cpu, Database, Network, Bot, Server, Gauge, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  const pillars = [
    {
      title: 'PERSONALIZED',
      badge: 'Evidence-Grounded',
      description: "Questions are dynamically formulated based on your actual projects, README documentation, and cohort learning journey.",
      icon: Sparkles,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30'
    },
    {
      title: 'ADAPTIVE',
      badge: 'State Machine',
      description: "The AI interviewer dynamically adjusts technical difficulty (Levels 1 to 5) and follow-up probes based on answer depth.",
      icon: Cpu,
      color: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30'
    },
    {
      title: 'EVIDENCE-AWARE',
      badge: 'Multi-Source RAG',
      description: "The agent retrieves your project evidence and architectural decisions instead of relying only on static generic questions.",
      icon: ShieldCheck,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
    }
  ];

  const topics = [
    { name: 'Retrieval-Augmented Generation (RAG)', icon: Network, desc: 'Hybrid search, BM25, Cohere cross-encoder reranking, context window budgeting.' },
    { name: 'Vector Databases', icon: Database, desc: 'Pinecone, pgvector, HNSW graph topology, distance metrics, single-stage filtering.' },
    { name: 'Prompt Engineering', icon: Sparkles, desc: 'System directives, structured JSON schema enforcement, prompt injection defense.' },
    { name: 'Agentic AI', icon: Bot, desc: 'ReAct execution loops, multi-agent graphs, state persistence, reflection loops.' },
    { name: 'Model Context Protocol (MCP)', icon: Cpu, desc: 'MCP Host-Client-Server protocol, JSON-RPC 2.0 schemas, context adapters.' },
    { name: 'AI System Deployment', icon: Server, desc: 'Next.js API routes, serverless edge functions, secret isolation, streaming.' },
    { name: 'Production AI & Observability', icon: Gauge, desc: 'RAGAS metrics, TTFT latency benchmarking, token cost tracking, semantic caching.' },
  ];

  return (
    <div className="space-y-20 py-8">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-4xl mx-auto pt-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-blue-500/30 text-xs font-semibold text-blue-300 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>ABTalks 31-Day Enterprise AI Engineering Cohort</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
          <span className="block text-slate-100">ABTalks AI</span>
          <span className="gradient-text">INTERVIEW AGENT</span>
        </h1>

        <p className="text-2xl sm:text-3xl font-medium text-amber-200/90 tracking-tight italic">
          “Don’t just tell us what you learned.<br className="hidden sm:inline" /> Show us what you understand.”
        </p>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          An AI technical interviewer that understands your learning journey, your projects, and the engineering decisions behind them.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/onboarding"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all group"
          >
            <span>Start Interview</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl glass-panel border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium text-sm transition-all"
          >
            How It Works
          </a>
        </div>
      </section>

      {/* 3 Pillars */}
      <section id="how-it-works" className="space-y-8 pt-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Built For Enterprise AI Engineering</h2>
          <p className="text-sm text-slate-400">Three pillars powering genuine technical evaluation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="glass-panel rounded-2xl p-6 border glass-card-hover space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${p.color} border`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-400">
                    {p.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">{p.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Scope Grid */}
      <section className="glass-panel rounded-3xl p-8 border border-slate-800 space-y-8 bg-slate-950/60">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">31-Day Cohort Curriculum Scope</h2>
            <p className="text-xs text-slate-400 mt-1">Evaluated across fundamental, intermediate, and trade-off concepts</p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            Full RAG & Context Integration
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((t, idx) => {
            const Icon = t.icon;
            return (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-bold text-slate-200 tracking-tight">{t.name}</h4>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">{t.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="glass-panel rounded-3xl p-10 border border-amber-500/20 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 text-center space-y-6">
        <h3 className="text-3xl font-extrabold text-white">Ready to test your engineering readiness?</h3>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Upload your project README, architecture diagrams, or cohort notes and let our AI Interview Agent evaluate your technical judgment.
        </p>
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
        >
          <span>Begin Candidate Onboarding</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
