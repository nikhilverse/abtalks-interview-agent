import { createClient } from '@supabase/supabase-js';

// Environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('your-supabase-project'));

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// In-Memory & Local Storage Fallback for full application functionality without Supabase credentials
interface LocalDBStore {
  candidates: Record<string, any>;
  projects: Record<string, any[]>;
  documents: Record<string, any[]>;
  documentChunks: Record<string, any[]>;
  skills: Record<string, any[]>;
  evidence: Record<string, any[]>;
  sessions: Record<string, any>;
  plans: Record<string, any>;
  questions: Record<string, any[]>;
  answers: Record<string, any[]>;
  evaluations: Record<string, any[]>;
  reports: Record<string, any>;
}

const globalForDb = global as unknown as { localDB: LocalDBStore };

if (!globalForDb.localDB) {
  globalForDb.localDB = {
    candidates: {},
    projects: {},
    documents: {},
    documentChunks: {},
    skills: {},
    evidence: {},
    sessions: {},
    plans: {},
    questions: {},
    answers: {},
    evaluations: {},
    reports: {},
  };
}

export const dbStore = globalForDb.localDB;

export class DatabaseService {
  // Candidate Operations
  static async saveCandidate(candidate: any) {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.from('candidates').upsert(candidate).select().single();
      if (!error && data) return data;
    }
    dbStore.candidates[candidate.id] = candidate;
    return candidate;
  }

  static async getCandidate(candidateId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('candidates').select('*').eq('id', candidateId).single();
      if (data) return data;
    }
    return dbStore.candidates[candidateId] || null;
  }

  // Document & Chunks Operations
  static async saveDocumentChunks(candidateId: string, chunks: any[]) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('document_chunks').insert(chunks);
    }
    if (!dbStore.documentChunks[candidateId]) {
      dbStore.documentChunks[candidateId] = [];
    }
    dbStore.documentChunks[candidateId].push(...chunks);
  }

  static async getDocumentChunks(candidateId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('document_chunks').select('*').eq('candidate_id', candidateId);
      if (data && data.length > 0) return data;
    }
    return dbStore.documentChunks[candidateId] || [];
  }

  // Candidate Skills & Profile
  static async saveSkills(candidateId: string, skills: any[]) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('skills').upsert(skills);
    }
    dbStore.skills[candidateId] = skills;
  }

  static async getSkills(candidateId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('skills').select('*').eq('candidate_id', candidateId);
      if (data && data.length > 0) return data;
    }
    return dbStore.skills[candidateId] || [];
  }

  // Interview Sessions
  static async saveSession(session: any) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('interview_sessions').upsert(session);
    }
    dbStore.sessions[session.id] = session;
    return session;
  }

  static async getSession(sessionId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('interview_sessions').select('*').eq('id', sessionId).single();
      if (data) return data;
    }
    return dbStore.sessions[sessionId] || null;
  }

  // Interview Questions & Evaluations
  static async saveQuestion(question: any) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('interview_questions').insert(question);
    }
    const sid = question.session_id;
    if (!dbStore.questions[sid]) dbStore.questions[sid] = [];
    dbStore.questions[sid].push(question);
    return question;
  }

  static async getSessionQuestions(sessionId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('interview_questions').select('*').eq('session_id', sessionId).order('question_number', { ascending: true });
      if (data && data.length > 0) return data;
    }
    return dbStore.questions[sessionId] || [];
  }

  static async saveAnswerAndEvaluation(answer: any, evaluation: any) {
    const sid = answer.session_id;
    if (isSupabaseConfigured && supabase) {
      await supabase.from('interview_answers').insert(answer);
      await supabase.from('answer_evaluations').insert(evaluation);
    }
    if (!dbStore.answers[sid]) dbStore.answers[sid] = [];
    if (!dbStore.evaluations[sid]) dbStore.evaluations[sid] = [];
    dbStore.answers[sid].push(answer);
    dbStore.evaluations[sid].push(evaluation);
  }

  static async getSessionEvaluations(sessionId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('answer_evaluations').select('*').eq('session_id', sessionId);
      if (data && data.length > 0) return data;
    }
    return dbStore.evaluations[sessionId] || [];
  }

  // Readiness Reports
  static async saveReport(report: any) {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('interview_reports').upsert(report);
    }
    dbStore.reports[report.session_id] = report;
    return report;
  }

  static async getReport(sessionId: string) {
    if (isSupabaseConfigured && supabase) {
      const { data } = await supabase.from('interview_reports').select('*').eq('session_id', sessionId).single();
      if (data) return data;
    }
    return dbStore.reports[sessionId] || null;
  }
}
