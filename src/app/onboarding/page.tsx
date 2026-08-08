'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Upload, FileText, CheckCircle, Loader2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';

export default function OnboardingPage() {
  const [name, setName] = useState('Alex Morgan');
  const [email, setEmail] = useState('alex.morgan@abtalks.ai');
  const [targetRole, setTargetRole] = useState('AI Engineer');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate (3 years Software Eng, 1 year AI)');
  const [githubUrl, setGithubUrl] = useState('https://github.com/alexmorgan-ai/enterprise-rag-agent');
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const steps = [
    { title: 'Uploading', desc: 'Securely receiving candidate documentation...' },
    { title: 'Extracting', desc: 'Parsing PDF text, README sections, & code schemas...' },
    { title: 'Understanding', desc: 'Analyzing architecture trade-offs & skill evidence...' },
    { title: 'Building profile', desc: 'Constructing candidate competency matrix...' },
    { title: 'Preparing interview', desc: 'Formulating adaptive technical questions...' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStepIndex(0);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('target_role', targetRole);
    formData.append('experience_level', experienceLevel);
    formData.append('github_url', githubUrl);

    files.forEach(file => {
      formData.append('documents', file);
    });

    // Simulate multi-step progress states
    for (let i = 0; i < steps.length; i++) {
      setStepIndex(i);
      await new Promise(r => setTimeout(r, 600));
    }

    try {
      const res = await fetch('/api/onboard', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (data.success && typeof window !== 'undefined') {
        localStorage.setItem('candidate_id', data.candidate.id);
        localStorage.setItem('candidate_name', data.candidate.name);
        window.location.href = '/profile';
      } else {
        // Fallback demo profile
        if (typeof window !== 'undefined') {
          localStorage.setItem('candidate_id', DEMO_CANDIDATE.id);
          localStorage.setItem('candidate_name', DEMO_CANDIDATE.name);
          window.location.href = '/profile';
        }
      }
    } catch (err) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('candidate_id', DEMO_CANDIDATE.id);
        localStorage.setItem('candidate_name', DEMO_CANDIDATE.name);
        window.location.href = '/profile';
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      {/* Page Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Step 1 of 3 • Candidate Setup</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Candidate Engineering Onboarding</h1>
        <p className="text-xs text-slate-400">
          Provide your learning background and project evidence to generate your AI candidate profile.
        </p>
      </div>

      {isSubmitting ? (
        /* Animated Progress Analysis Box */
        <div className="glass-panel rounded-3xl p-10 border border-blue-500/30 text-center space-y-8 bg-slate-950/80">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-amber-400 p-0.5 mx-auto animate-pulse">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Analyzing your engineering journey…</h3>
            <p className="text-xs text-blue-400 font-medium">{steps[stepIndex].desc}</p>
          </div>

          <div className="max-w-md mx-auto space-y-3 text-left">
            {steps.map((st, idx) => {
              const isDone = idx < stepIndex;
              const isCurrent = idx === stepIndex;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                    isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                      : isCurrent
                      ? 'bg-blue-950/40 border-blue-500/40 text-blue-200'
                      : 'bg-slate-900/40 border-slate-800 text-slate-500'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-slate-700 shrink-0" />
                  )}
                  <span className="text-xs font-semibold">{st.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Onboarding Form */
        <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-8 border border-slate-800 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Candidate Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                placeholder="e.g. Alex Morgan"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                placeholder="e.g. alex@abtalks.ai"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Target Role *</label>
              <input
                type="text"
                required
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                placeholder="e.g. AI Engineer / RAG Architect"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Experience Level *</label>
              <select
                value={experienceLevel}
                onChange={e => setExperienceLevel(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
              >
                <option value="Junior (0-2 years)">Junior (0-2 years)</option>
                <option value="Intermediate (3 years Software Eng, 1 year AI)">Intermediate (3+ years)</option>
                <option value="Senior (5+ years AI Engineering)">Senior (5+ years)</option>
                <option value="Principal AI Architect">Principal AI Architect</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">GitHub Repository URL (Optional)</label>
            <input
              type="url"
              value={githubUrl}
              onChange={e => setGithubUrl(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
              placeholder="https://github.com/username/project"
            />
          </div>

          {/* Upload Documents Zone */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300">
              Upload Learning Evidence (Resume, Project README, Architecture diagrams, DOCX, TXT, MD)
            </label>
            <div className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 text-center space-y-3 bg-slate-900/40 transition-colors">
              <Upload className="w-8 h-8 text-amber-400 mx-auto" />
              <div>
                <p className="text-xs font-semibold text-slate-200">Drag & drop files or click to browse</p>
                <p className="text-[10px] text-slate-500 mt-1">Supports PDF, DOCX, TXT, Markdown files</p>
              </div>
              <input
                type="file"
                multiple
                accept=".pdf,.docx,.txt,.md"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-blue-400" />
                Select Files
              </label>

              {files.length > 0 && (
                <div className="pt-2 text-xs text-emerald-400 font-medium">
                  {files.length} file(s) selected: {files.map(f => f.name).join(', ')}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between">
            <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Documents parsed server-side with strict candidate privacy.</span>
            </div>
            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all"
            >
              <span>Analyze & Build Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
