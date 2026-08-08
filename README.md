# ABTalks AI — Interview Agent

> **Hackathon Challenge**: “Build the interviewer, not the interview.”  
> **Tagline**: *“Don’t just tell us what you learned. Show us what you understand.”*

ABTalks AI — Interview Agent is a production-quality full-stack technical interview application created for the **ABTalks 31-Day Enterprise AI Engineering Cohort**.

---

## 🌟 Key Product Differentiators

Unlike generic chatbots or static question generators, ABTalks AI Interview Agent implements a complete candidate-aware evaluation loop:

```
Candidate Learning Journey
        ↓
Candidate Projects + Evidence (PDF / DOCX / TXT / Markdown)
        ↓
AI Candidate Profile (Skill Matrix & Strengths/Weaknesses)
        ↓
AI Interview Planner (Structured Topic Weighting JSON)
        ↓
Personalized Technical Question (Evidence-Aware Selection Reason)
        ↓
Candidate Answer (Text + Speech-to-Text Voice Input)
        ↓
Answer Evaluation (1-10 Correctness, Depth, Judgment, Evidence Consistency)
        ↓
Adaptive State Machine (Levels 1 - 5 Difficulty & Action Router)
        ↓
Engineering Readiness Report (8-Axis Radar Chart & Learning Roadmap)
```

---

## 🚀 Quick Start Instructions

### Prerequisites
- Node.js 18+ or 20+
- npm 9+ or 10+

### Installation & Local Run

1. Clone or navigate to directory:
   ```bash
   cd abtalks-interview-agent
   ```

2. Copy environment file:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run automated test suite:
   ```bash
   npm test
   ```

5. Start local dev server:
   ```bash
   npm run dev
   ```

6. Open browser at [http://localhost:3000](http://localhost:3000)

---

## ⚡ Instant 1-Click Demo

Click the **"⚡ Load Demo Candidate"** button in the header navigation bar to instantly load the pre-configured candidate **Alex Morgan** (AI Engineer with 3 projects & uploaded evidence docs). You can immediately test:
- Candidate Learning Profile & Journey Visualizer (`/profile`)
- AI Interview Planner & Mode Setup (`/setup`)
- Live Adaptive Technical Interview (`/interview`)
- Engineering Readiness Report & Radar Chart (`/report`)
- Interview Replay & Breakdown (`/replay`)
- ABTalks Cohort Admin Dashboard (`/admin`)

---

## 🛠️ Architecture Overview

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide Icons, Custom Glassmorphism Theme.
- **Backend & APIs**: Next.js API Routes (`/api/onboard`, `/api/interview/start`, `/api/interview/answer`, `/api/report/[sessionId]`, `/api/mcp`).
- **Data & Vector Storage**: PostgreSQL schema (`schema.sql`) + dual-mode resilient local fallback database.
- **RAG Engine**: Multi-source context retrieval across ABTalks Curriculum + Candidate Projects + Verified Evidence + Prior Answers.
- **AI State Machine**: Gemini API integration with structured JSON generation, adaptive difficulty scaling (1 to 5), and dynamic action routing (`CONTINUE`, `PROBE`, `CLARIFY`, `INCREASE_DIFFICULTY`, `DECREASE_DIFFICULTY`, `CHALLENGE_ASSUMPTION`).
- **MCP Protocol**: Candidate Context Model Context Protocol (MCP) server adapter (`CandidateMCPAdapter`) exposing tools: `get_candidate_profile`, `get_project_details`, `get_skill_evidence`, `search_candidate_knowledge`, `get_previous_answers`, `get_learning_progress`.
