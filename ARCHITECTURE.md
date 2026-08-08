# System Architecture — ABTalks AI Interview Agent

## Core Service Boundaries

```
[ Frontend: Next.js 14 App Router ]
      │
      ├──> /api/onboard (DocumentIngestionPipeline: PDF/DOCX/TXT text extraction & chunking)
      │
      ├──> /api/interview/start (AIInterviewEngine: State Machine Init & RAGEngine Retrieval)
      │
      ├──> /api/interview/answer (GeminiAIService JSON evaluation & Adaptive Difficulty Router)
      │
      ├──> /api/report/[sessionId] (Readiness Analytics & Radar Data Compiler)
      │
      └──> /api/mcp (CandidateMCPAdapter: Model Context Protocol JSON-RPC Handler)
```

---

## Service Contracts & Interfaces

### 1. `startInterview(candidateId, mode)`
- **Input**: `candidate_id: string`, `mode: string`
- **Output**: `sessionId: string`, `question: GeneratedQuestion`, `state: InterviewState`

### 2. `submitAnswer(sessionId, question, answerText, currentState)`
- **Input**: `sessionId: string`, `question: GeneratedQuestion`, `answerText: string`
- **Output**: `evaluation: AnswerEvaluation`, `nextQuestion: GeneratedQuestion`, `isCompleted: boolean`

### 3. `evaluateAnswer(question, candidateAnswer, state)`
- **Input**: `question: GeneratedQuestion`, `candidateAnswer: string`, `state: InterviewState`
- **Metrics Calculated**: Correctness (1-10), Depth (1-10), Clarity (1-10), Engineering Judgment (1-10), Evidence Consistency (1-10), Missing Concepts, Recommended Action, Difficulty Adjustment.

### 4. `retrieveContext(candidateId, topicKey, queryText)`
- **Input**: `candidateId: string`, `topicKey: string`, `queryText: string`
- **Sources Retrieved**: ABTalks Curriculum Base + Candidate Project Chunks + Candidate Evidence + Previous Answers.

---

## Extensible Interview Modes

The system supports modular interview modes without code rewrite:
- `Cohort Interview`: Full ABTalks curriculum balance.
- `System Design`: Concurrency, latency, scale, and cost trade-offs.
- `Technical Deep Dive`: Evidence inspection of uploaded project codebases.
- `Stress Interview`: Edge-case assumption challenges and high difficulty follow-ups.
