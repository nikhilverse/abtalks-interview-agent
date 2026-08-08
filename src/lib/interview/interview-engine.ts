import { DatabaseService } from '../db/db';
import { RAGEngine, RetrievedContext } from '../rag/rag';
import { GeminiAIService } from '../ai/gemini';
import { DEMO_CANDIDATE } from '../demo/demo-candidate';

export type RecommendedAction = 
  | 'CONTINUE' 
  | 'PROBE' 
  | 'CLARIFY' 
  | 'INCREASE_DIFFICULTY' 
  | 'DECREASE_DIFFICULTY' 
  | 'CHALLENGE_ASSUMPTION' 
  | 'ASK_FOR_EVIDENCE' 
  | 'MOVE_COMPETENCY';

export interface AnswerEvaluation {
  correctness: number; // 1-10
  depth: number; // 1-10
  clarity: number; // 1-10
  engineering_judgment: number; // 1-10
  evidence_consistency: number; // 1-10
  missing_concepts: string[];
  strong_points: string[];
  recommended_action: RecommendedAction;
  feedback_summary: string;
  difficulty_adjustment: {
    previous_difficulty: number;
    new_difficulty: number;
    reason: string;
  };
}

export interface GeneratedQuestion {
  question_number: number;
  competency: string;
  difficulty_level: number; // 1-5
  question_text: string;
  selection_reason: string;
  evidence_source?: string;
  question_type: 'conceptual' | 'evidence_based' | 'scenario_challenge' | 'follow_up';
}

export interface InterviewState {
  sessionId: string;
  candidateId: string;
  mode: string;
  currentQuestionIndex: number;
  currentDifficulty: number;
  currentTopicIndex: number;
  topics: string[];
  history: Array<{
    question: GeneratedQuestion;
    answer?: string;
    evaluation?: AnswerEvaluation;
  }>;
}

export class AIInterviewEngine {
  private static topicsList = ['rag', 'vector_dbs', 'prompt_engineering', 'agentic_ai', 'mcp', 'ai_deployment', 'production_systems'];

  /**
   * Initialize a new adaptive interview session
   */
  static async startSession(candidateId: string, mode = 'Cohort Interview'): Promise<InterviewState> {
    const session = {
      id: `session-${Date.now()}`,
      candidate_id: candidateId,
      mode,
      status: 'active',
      current_question_index: 1,
      current_difficulty: 3,
      overall_score: 0,
      started_at: new Date().toISOString()
    };

    await DatabaseService.saveSession(session);

    return {
      sessionId: session.id,
      candidateId,
      mode,
      currentQuestionIndex: 1,
      currentDifficulty: 3,
      currentTopicIndex: 0,
      topics: this.topicsList,
      history: []
    };
  }

  /**
   * Generate next evidence-grounded adaptive interview question
   */
  static async generateQuestion(
    state: InterviewState,
    previousEvaluation?: AnswerEvaluation
  ): Promise<GeneratedQuestion> {
    const topicKey = state.topics[state.currentTopicIndex % state.topics.length];
    const retrieved = await RAGEngine.retrieveContext(state.candidateId, topicKey, 'technical implementation design trade-offs');

    let difficulty = state.currentDifficulty;
    let questionType: GeneratedQuestion['question_type'] = 'evidence_based';
    let actionReason = 'Initial question targeted at candidate baseline evidence.';

    if (previousEvaluation) {
      difficulty = previousEvaluation.difficulty_adjustment.new_difficulty;
      actionReason = previousEvaluation.difficulty_adjustment.reason;

      if (previousEvaluation.recommended_action === 'PROBE') {
        questionType = 'follow_up';
      } else if (previousEvaluation.recommended_action === 'CHALLENGE_ASSUMPTION') {
        questionType = 'scenario_challenge';
      } else if (difficulty >= 4) {
        questionType = 'scenario_challenge';
      }
    }

    // Try Gemini AI generation
    const prompt = `
You are ABTalks AI Lead Technical Interviewer conducting a ${state.mode}.
Evaluate candidate for topic: ${topicKey.toUpperCase()} (Difficulty Level ${difficulty}/5).

[Retrieved Evidence Context]
${retrieved.assembledContextText}

Previous Action Reason: ${actionReason}

Generate a concise, sharp technical question formatted as structured JSON:
{
  "question_text": "The technical question...",
  "selection_reason": "This question was selected because your project evidence mentions [X] and we are evaluating [Y].",
  "evidence_source": "Project README / Evidence doc name",
  "question_type": "${questionType}"
}
`;

    const aiResult = await GeminiAIService.generateJSON<{
      question_text: string;
      selection_reason: string;
      evidence_source: string;
      question_type: string;
    }>(prompt);

    if (aiResult && aiResult.question_text) {
      return {
        question_number: state.currentQuestionIndex,
        competency: topicKey,
        difficulty_level: difficulty,
        question_text: aiResult.question_text,
        selection_reason: aiResult.selection_reason || `Evaluating ${topicKey.toUpperCase()} based on candidate project evidence.`,
        evidence_source: aiResult.evidence_source || retrieved.candidateEvidence[0]?.source_document || 'Cohort Project Evidence',
        question_type: questionType
      };
    }

    // Fallback evidence-grounded questions per topic & difficulty
    return this.getFallbackQuestion(topicKey, difficulty, state.currentQuestionIndex, retrieved);
  }

  /**
   * Evaluate Candidate Answer across technical dimensions
   */
  static async evaluateAnswer(
    question: GeneratedQuestion,
    candidateAnswer: string,
    state: InterviewState
  ): Promise<AnswerEvaluation> {
    const retrieved = await RAGEngine.retrieveContext(state.candidateId, question.competency, candidateAnswer);

    const evalPrompt = `
You are an expert AI Engineering Interviewer evaluating a candidate's answer for competency: ${question.competency}.
Question Asked: "${question.question_text}"
Candidate Answer: "${candidateAnswer}"

[Expected Ground Truth / Evidence Context]
${retrieved.assembledContextText}

Evaluate strictly on 1-10 numerical scale and return JSON:
{
  "correctness": 8,
  "depth": 7,
  "clarity": 9,
  "engineering_judgment": 8,
  "evidence_consistency": 8,
  "missing_concepts": ["concept 1"],
  "strong_points": ["strong point 1"],
  "recommended_action": "INCREASE_DIFFICULTY | DECREASE_DIFFICULTY | PROBE | CONTINUE | CHALLENGE_ASSUMPTION",
  "feedback_summary": "Concise 2-sentence technical evaluation feedback."
}
`;

    const aiEval = await GeminiAIService.generateJSON<Partial<AnswerEvaluation>>(evalPrompt);

    // Score calculation logic
    let correctness = aiEval?.correctness ?? 7;
    let depth = aiEval?.depth ?? 6;
    let clarity = aiEval?.clarity ?? 8;
    let engineering_judgment = aiEval?.engineering_judgment ?? 7;
    let evidence_consistency = aiEval?.evidence_consistency ?? 8;

    // Rule-based heuristic verification for fallback accuracy
    const ansLower = candidateAnswer.toLowerCase();
    if (ansLower.length < 15) {
      correctness = Math.min(correctness, 3);
      depth = Math.min(depth, 2);
    }
    if (ansLower.includes('cross-encoder') || ansLower.includes('rerank') || ansLower.includes('hnsw') || ansLower.includes('mcp')) {
      depth = Math.max(depth, 8);
      engineering_judgment = Math.max(engineering_judgment, 8);
    }

    const avgScore = (correctness + depth + clarity + engineering_judgment + evidence_consistency) / 5;
    let newDifficulty = question.difficulty_level;
    let reason = 'Candidate demonstrated steady technical performance.';
    let action: RecommendedAction = 'CONTINUE';

    if (avgScore >= 8.5 && question.difficulty_level < 5) {
      newDifficulty = Math.min(5, question.difficulty_level + 1);
      action = 'INCREASE_DIFFICULTY';
      reason = `Score ${avgScore.toFixed(1)}/10: Candidate showed strong conceptual depth and engineering judgment.`;
    } else if (avgScore < 5.5 && question.difficulty_level > 1) {
      newDifficulty = Math.max(1, question.difficulty_level - 1);
      action = 'DECREASE_DIFFICULTY';
      reason = `Score ${avgScore.toFixed(1)}/10: Adjusting difficulty down to solidify foundational concepts.`;
    } else if (avgScore >= 6.0 && avgScore < 8.0) {
      action = 'PROBE';
      reason = `Score ${avgScore.toFixed(1)}/10: Good baseline answer. Probing missing trade-offs.`;
    }

    const evaluation: AnswerEvaluation = {
      correctness,
      depth,
      clarity,
      engineering_judgment,
      evidence_consistency,
      missing_concepts: aiEval?.missing_concepts || (avgScore < 7 ? ['Retrieval benchmarking', 'Latency optimization'] : []),
      strong_points: aiEval?.strong_points || ['Clear conceptual framing', 'Relevant tech stack mention'],
      recommended_action: aiEval?.recommended_action || action,
      feedback_summary: aiEval?.feedback_summary || `Answer scored ${avgScore.toFixed(1)}/10 across technical accuracy and engineering judgment.`,
      difficulty_adjustment: {
        previous_difficulty: question.difficulty_level,
        new_difficulty: newDifficulty,
        reason
      }
    };

    return evaluation;
  }

  /**
   * Deterministic Fallback Questions grounded in candidate evidence
   */
  private static getFallbackQuestion(
    topicKey: string,
    difficulty: number,
    qNum: number,
    retrieved: RetrievedContext
  ): GeneratedQuestion {
    const chunk = retrieved.documentChunks[0];
    const source = chunk ? chunk.source_name : 'Project Evidence';

    const fallbackQuestions: Record<string, string[]> = {
      rag: [
        'In your RAG Knowledge Assistant project, you used a 512-token chunk size with 50-token overlap. Why did you choose this chunking strategy over dynamic semantic chunking?',
        'You implemented Pinecone with Cohere Reranking. Why did you introduce a cross-encoder reranker rather than relying purely on vector similarity scores?',
        'Scenario: You have 1 million documents, 100 concurrent users, and a strict 200ms latency budget. How would you redesign your RAG indexing and retrieval pipeline?'
      ],
      vector_dbs: [
        'Your project notes compare Pinecone and pgvector. Why did you choose a managed vector database rather than extending PostgreSQL with pgvector?',
        'When configuring HNSW indexes, how do the m and ef_construction parameters impact memory consumption vs query recall latency?',
        'How do you handle vector distance metrics when switching from Cosine Similarity to Normalized Dot Product in production?'
      ],
      mcp: [
        'Your documentation mentions implementing Model Context Protocol (MCP). How does your MCP server structure candidate resources and tool execution schemas?',
        'In MCP architecture, what are the trade-offs between stdio transport for local agents versus SSE transport over HTTP for distributed web apps?',
        'How do you enforce authorization and input validation on MCP tool calls to prevent prompt injection exploit vectors?'
      ],
      agentic_ai: [
        'Your Autonomous Research Agent uses a ReAct pattern. How do you prevent your supervisor agent from entering infinite execution loops when a tool API returns errors?',
        'How do you manage short-term working memory vs long-term vector memory when delegating sub-tasks across worker agents?',
        'Scenario: An agent fails mid-execution during a complex 5-step workflow. How do you implement state persistence and recovery?'
      ],
      prompt_engineering: [
        'Why is relying on verbal system prompt instructions ("Please return JSON") dangerous in production compared to enforcing native JSON Response Schemas?',
        'How do you design prompt injection defense layers when incorporating untrusted user inputs into RAG context templates?'
      ],
      ai_deployment: [
        'Your document ingestion pipeline takes 25 seconds to parse and embed files. How do you deploy this on Vercel serverless without hitting execution timeout limits?',
        'How do you secure AI API keys on the server side while streaming real-time tokens to a frontend React application?'
      ],
      production_systems: [
        'How do you evaluate RAG answer quality in production using context recall, context precision, and faithfulness metrics?',
        'How would you implement semantic caching with Redis to reduce Gemini LLM API costs by 40% without returning stale responses?'
      ]
    };

    const list = fallbackQuestions[topicKey] || fallbackQuestions['rag'];
    const textIndex = Math.min(difficulty - 1, list.length - 1);
    const questionText = list[Math.max(0, textIndex)];

    return {
      question_number: qNum,
      competency: topicKey,
      difficulty_level: difficulty,
      question_text: questionText,
      selection_reason: `Selected because candidate project documentation (${source}) mentions ${topicKey.toUpperCase()} architecture.`,
      evidence_source: source,
      question_type: difficulty >= 4 ? 'scenario_challenge' : 'evidence_based'
    };
  }
}
