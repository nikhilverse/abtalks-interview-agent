-- ABTalks AI - Interview Agent Database Schema
-- Supabase PostgreSQL with pgvector support

-- Enable Vector Extension if available
CREATE EXTENSION IF NOT EXISTS vector;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'candidate',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Candidates Table
CREATE TABLE IF NOT EXISTS candidates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  target_role VARCHAR(255) NOT NULL,
  experience_level VARCHAR(100) NOT NULL,
  github_url VARCHAR(500),
  cohort_id VARCHAR(100) DEFAULT 'abtalks-cohort-31day',
  readiness_score INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Candidate Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  tech_stack TEXT[],
  architecture_summary TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Candidate Documents Table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_size INT NOT NULL,
  category VARCHAR(100) NOT NULL, -- resume, readme, architecture, notes, evidence
  storage_path VARCHAR(500),
  status VARCHAR(50) DEFAULT 'processed',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Document Chunks (for RAG & Vector Search)
CREATE TABLE IF NOT EXISTS document_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  topic VARCHAR(100) NOT NULL,
  source_name VARCHAR(255) NOT NULL,
  page_number INT,
  content TEXT NOT NULL,
  embedding vector(768),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for Vector Search
CREATE INDEX IF NOT EXISTS document_chunks_embedding_idx ON document_chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 100);

-- 6. Skills Table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  topic VARCHAR(100) NOT NULL, -- RAG, Vector Databases, Prompt Engineering, Agentic AI, MCP, AI Deployment, Production AI, System Design
  proficiency_level VARCHAR(50) NOT NULL, -- Beginner, Intermediate, Advanced, Expert
  confidence_percentage INT NOT NULL,
  strengths TEXT[],
  weaknesses TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Candidate Evidence Table
CREATE TABLE IF NOT EXISTS candidate_evidence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  skill_topic VARCHAR(100) NOT NULL,
  evidence_text TEXT NOT NULL,
  source_document VARCHAR(255) NOT NULL,
  gap_analysis TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Interview Sessions Table
CREATE TABLE IF NOT EXISTS interview_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  mode VARCHAR(100) NOT NULL, -- Cohort Interview, System Design, Technical Deep Dive, Stress Interview
  status VARCHAR(50) DEFAULT 'active', -- active, completed, cancelled
  current_question_index INT DEFAULT 0,
  current_difficulty INT DEFAULT 3,
  overall_score INT DEFAULT 0,
  started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- 9. Interview Plans Table
CREATE TABLE IF NOT EXISTS interview_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  topic_weights JSONB NOT NULL,
  focus_areas TEXT[],
  target_question_count INT DEFAULT 10,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Interview Questions Table
CREATE TABLE IF NOT EXISTS interview_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  question_number INT NOT NULL,
  competency VARCHAR(100) NOT NULL,
  difficulty_level INT NOT NULL, -- 1 to 5
  question_text TEXT NOT NULL,
  selection_reason TEXT NOT NULL,
  evidence_source TEXT,
  retrieved_context JSONB,
  question_type VARCHAR(50) DEFAULT 'conceptual', -- conceptual, evidence_based, scenario_challenge, follow_up
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 11. Interview Answers Table
CREATE TABLE IF NOT EXISTS interview_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  question_id UUID REFERENCES interview_questions(id) ON DELETE CASCADE,
  answer_text TEXT NOT NULL,
  input_mode VARCHAR(50) DEFAULT 'text', -- text or voice
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. Answer Evaluations Table
CREATE TABLE IF NOT EXISTS answer_evaluations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  question_id UUID REFERENCES interview_questions(id) ON DELETE CASCADE,
  answer_id UUID REFERENCES interview_answers(id) ON DELETE CASCADE,
  correctness INT NOT NULL, -- 1-10
  depth INT NOT NULL, -- 1-10
  clarity INT NOT NULL, -- 1-10
  engineering_judgment INT NOT NULL, -- 1-10
  evidence_consistency INT NOT NULL, -- 1-10
  missing_concepts TEXT[],
  strong_points TEXT[],
  recommended_action VARCHAR(100) NOT NULL, -- CONTINUE, PROBE, CLARIFY, INCREASE_DIFFICULTY, DECREASE_DIFFICULTY, CHALLENGE_ASSUMPTION
  feedback_summary TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 13. Interview Readiness Reports Table
CREATE TABLE IF NOT EXISTS interview_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES interview_sessions(id) ON DELETE CASCADE,
  candidate_id UUID REFERENCES candidates(id) ON DELETE CASCADE,
  overall_readiness_score INT NOT NULL,
  competency_scores JSONB NOT NULL,
  strengths TEXT[] NOT NULL,
  weaknesses TEXT[] NOT NULL,
  evidence_summary TEXT[] NOT NULL,
  recommended_learning TEXT[] NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
