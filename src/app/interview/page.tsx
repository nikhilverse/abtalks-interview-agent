'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, Bot, Send, SkipForward, StopCircle, Loader2, CheckCircle2, 
  AlertCircle, ShieldCheck, Flame, Cpu, ArrowUpRight, ArrowDownRight, RefreshCw, Volume2 
} from 'lucide-react';
import { GeneratedQuestion, AnswerEvaluation } from '@/lib/interview/interview-engine';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';
import AudioRecorder from '@/components/AudioRecorder';

export default function LiveInterviewPage() {
  const router = useRouter();
  const [candidateId, setCandidateId] = useState('alex-morgan-demo-001');
  const [candidateName, setCandidateName] = useState('Alex Morgan');
  const [mode, setMode] = useState('Cohort Interview');
  const [sessionId, setSessionId] = useState('');
  
  const [currentQuestion, setCurrentQuestion] = useState<GeneratedQuestion | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingQuestion, setIsLoadingQuestion] = useState(true);

  const [lastEvaluation, setLastEvaluation] = useState<AnswerEvaluation | null>(null);
  const [history, setHistory] = useState<Array<{ question: GeneratedQuestion; answer: string; eval: AnswerEvaluation }>>([]);
  const [questionCount, setQuestionCount] = useState(1);
  const [currentDifficulty, setCurrentDifficulty] = useState(3);
  const [currentState, setCurrentState] = useState<any>(null);

  // Initialize session and fetch 1st question
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const cid = localStorage.getItem('candidate_id') || DEMO_CANDIDATE.id;
      const cname = localStorage.getItem('candidate_name') || DEMO_CANDIDATE.name;
      const imode = localStorage.getItem('interview_mode') || 'Cohort Interview';
      setCandidateId(cid);
      setCandidateName(cname);
      setMode(imode);

      startInterviewSession(cid, imode);
    }
  }, []);

  const startInterviewSession = async (cid: string, imode: string) => {
    setIsLoadingQuestion(true);
    try {
      const res = await fetch('/api/interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidate_id: cid, mode: imode })
      });
      const data = await res.json();
      if (data.success) {
        setSessionId(data.sessionId);
        setCurrentQuestion(data.question);
        setCurrentDifficulty(data.question.difficulty_level);
        setCurrentState(data.state);
      }
    } catch (err) {
      console.warn('[Interview Start Warning]:', err);
    } finally {
      setIsLoadingQuestion(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!answerText.trim() || !currentQuestion || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/interview/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          candidateId,
          question: currentQuestion,
          answerText,
          currentState
        })
      });
      const data = await res.json();

      if (data.success) {
        setLastEvaluation(data.evaluation);
        setHistory(prev => [...prev, { question: currentQuestion, answer: answerText, eval: data.evaluation }]);
        setAnswerText('');

        if (data.isCompleted || questionCount >= 8) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('last_session_id', sessionId);
            router.push('/completion');
          }
        } else if (data.nextQuestion) {
          setCurrentQuestion(data.nextQuestion);
          setQuestionCount(prev => prev + 1);
          setCurrentDifficulty(data.nextQuestion.difficulty_level);
          if (data.updatedState) setCurrentState(data.updatedState);
        }
      }
    } catch (err) {
      console.error('[Submit Answer Error]:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkipQuestion = () => {
    setAnswerText('Skipped by candidate for time budgeting.');
    handleSubmitAnswer();
  };

  const handleEndInterview = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('last_session_id', sessionId || 'session-demo');
      router.push('/completion');
    }
  };

  const getDifficultyBadge = (level: number) => {
    switch (level) {
      case 1: return { label: '1 • Beginner', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 2: return { label: '2 • Basic', color: 'bg-teal-500/10 text-teal-400 border-teal-500/30' };
      case 3: return { label: '3 • Intermediate', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 4: return { label: '4 • Advanced', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 5: return { label: '5 • Expert', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };
      default: return { label: `${level} • Intermediate`, color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-2">
      {/* LEFT SIDEBAR (Candidate Info & Progress Tracker) */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-800/80 pb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              AM
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">{candidateName}</h3>
              <p className="text-[11px] text-blue-400 font-medium">{mode}</p>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Interview Progress</span>
              <span className="font-bold text-white">Q{questionCount} of ~8</span>
            </div>
            <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
              <div
                className="bg-gradient-to-r from-blue-500 to-amber-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${(questionCount / 8) * 100}%` }}
              />
            </div>
          </div>

          {/* Answered Questions History Snippets */}
          <div className="space-y-2 pt-2 border-t border-slate-800/60">
            <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Evaluation Stream</p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {history.length === 0 ? (
                <p className="text-[11px] text-slate-500 italic">Interview in progress...</p>
              ) : (
                history.map((h, i) => (
                  <div key={i} className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] space-y-1">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="font-bold text-slate-300">Q{h.question.question_number}: {h.question.competency.toUpperCase()}</span>
                      <span className="text-amber-400 font-semibold">{((h.eval.correctness + h.eval.depth + h.eval.engineering_judgment)/3).toFixed(1)}/10</span>
                    </div>
                    <p className="text-slate-400 line-clamp-1">{h.eval.feedback_summary}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* CENTER WORKSPACE (AI Interviewer & Question/Answer Form) */}
      <main className="lg:col-span-6 space-y-6">
        {/* Question Header Card */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4 bg-slate-950/80">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Bot className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-white">ABTalks Lead AI Technical Interviewer</h2>
                <p className="text-[10px] text-slate-400">Evaluating: <strong className="text-amber-300 uppercase">{currentQuestion?.competency.replace('_', ' ') || 'RAG'}</strong></p>
              </div>
            </div>

            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getDifficultyBadge(currentDifficulty).color}`}>
              Level {getDifficultyBadge(currentDifficulty).label}
            </span>
          </div>

          {/* Question Text */}
          {isLoadingQuestion ? (
            <div className="py-10 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-amber-400 animate-spin mx-auto" />
              <p className="text-xs text-slate-400">Formulating evidence-aware question using Gemini RAG pipeline...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Evidence Selection Reason Badge */}
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-500/20 text-xs text-blue-300 space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-amber-300 text-[11px]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Why This Question Was Formulated:</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-300">
                  {currentQuestion?.selection_reason}
                </p>
              </div>

              {/* Question Text Box */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 text-sm font-medium text-slate-100 leading-relaxed">
                {currentQuestion?.question_text}
              </div>
            </div>
          )}

          {/* Candidate Answer Text Area */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-300">Your Engineering Answer:</label>
              <AudioRecorder onTranscript={(text) => setAnswerText(prev => prev ? `${prev} ${text}` : text)} />
            </div>

            <textarea
              rows={5}
              value={answerText}
              onChange={e => setAnswerText(e.target.value)}
              placeholder="Explain your technical design, engineering trade-offs, architecture decisions, and code rationale..."
              className="w-full p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 leading-relaxed font-mono"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handleSkipQuestion}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-xl glass-panel border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Skip</span>
              </button>

              <button
                onClick={handleEndInterview}
                className="px-4 py-2 rounded-xl glass-panel border border-rose-500/20 text-rose-400 hover:bg-rose-950/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
              >
                <StopCircle className="w-3.5 h-3.5" />
                <span>End Interview</span>
              </button>
            </div>

            <button
              onClick={handleSubmitAnswer}
              disabled={isSubmitting || !answerText.trim()}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center gap-2 disabled:opacity-50 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Evaluating Answer...</span>
                </>
              ) : (
                <>
                  <span>Submit Answer</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Real-Time Answer Evaluation Drawer */}
        {lastEvaluation && (
          <div className="glass-panel rounded-2xl p-5 border border-amber-500/30 space-y-3 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 animate-in fade-in duration-300">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                Last Answer Evaluation Summary
              </span>
              <span className="text-[11px] font-semibold text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
                Action: {lastEvaluation.recommended_action}
              </span>
            </div>

            <p className="text-xs text-slate-300">{lastEvaluation.feedback_summary}</p>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 pt-1 text-center">
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-[10px] text-slate-400">Correctness</p>
                <p className="text-xs font-extrabold text-amber-400">{lastEvaluation.correctness}/10</p>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-[10px] text-slate-400">Depth</p>
                <p className="text-xs font-extrabold text-blue-400">{lastEvaluation.depth}/10</p>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-[10px] text-slate-400">Clarity</p>
                <p className="text-xs font-extrabold text-emerald-400">{lastEvaluation.clarity}/10</p>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-[10px] text-slate-400">Judgment</p>
                <p className="text-xs font-extrabold text-purple-400">{lastEvaluation.engineering_judgment}/10</p>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-[10px] text-slate-400">Evidence</p>
                <p className="text-xs font-extrabold text-indigo-400">{lastEvaluation.evidence_consistency}/10</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* RIGHT SIDEBAR (Live Adaptive Metrics & Competency Context) */}
      <aside className="lg:col-span-3 space-y-4">
        <div className="glass-panel rounded-2xl p-5 border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider border-b border-slate-800 pb-2">
            Interviewer State Engine
          </h3>

          <div className="space-y-3">
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Competency Under Evaluation</p>
              <p className="text-xs font-bold text-amber-400 capitalize">{currentQuestion?.competency.replace('_', ' ') || 'RAG'}</p>
            </div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium">Question Type</p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
                {currentQuestion?.question_type || 'evidence_based'}
              </span>
            </div>

            <div>
              <p className="text-[10px] text-slate-400 font-medium">Retrieved Evidence Source</p>
              <p className="text-[11px] text-slate-300 font-mono truncate">{currentQuestion?.evidence_source || 'Candidate README.md'}</p>
            </div>

            {lastEvaluation?.difficulty_adjustment && (
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <p className="text-[10px] font-bold text-amber-400">Difficulty Transition Reason:</p>
                <p className="text-[10px] text-slate-400 leading-normal">
                  {lastEvaluation.difficulty_adjustment.reason}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
