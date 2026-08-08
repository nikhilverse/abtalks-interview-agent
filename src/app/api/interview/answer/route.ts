import { NextRequest, NextResponse } from 'next/server';
import { AIInterviewEngine, GeneratedQuestion, AnswerEvaluation, InterviewState } from '@/lib/interview/interview-engine';
import { DatabaseService } from '@/lib/db/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, candidateId, question, answerText, currentState } = body;

    const currentQuestion = question as GeneratedQuestion;
    const state = (currentState || {
      sessionId,
      candidateId,
      mode: 'Cohort Interview',
      currentQuestionIndex: currentQuestion.question_number,
      currentDifficulty: currentQuestion.difficulty_level,
      currentTopicIndex: 0,
      topics: ['rag', 'vector_dbs', 'prompt_engineering', 'agentic_ai', 'mcp', 'ai_deployment', 'production_systems'],
      history: []
    }) as InterviewState;

    // 1. Evaluate candidate answer
    const evaluation = await AIInterviewEngine.evaluateAnswer(currentQuestion, answerText, state);

    // Save answer and evaluation in database
    const answerObj = {
      session_id: sessionId,
      question_id: `q-${currentQuestion.question_number}`,
      answer_text: answerText,
      submitted_at: new Date().toISOString()
    };
    const evalObj = {
      session_id: sessionId,
      question_id: `q-${currentQuestion.question_number}`,
      ...evaluation
    };
    await DatabaseService.saveAnswerAndEvaluation(answerObj, evalObj);

    // Update state for next step
    const updatedQuestionIndex = state.currentQuestionIndex + 1;
    const updatedTopicIndex = state.currentTopicIndex + 1;
    const updatedDifficulty = evaluation.difficulty_adjustment.new_difficulty;

    const updatedState: InterviewState = {
      ...state,
      currentQuestionIndex: updatedQuestionIndex,
      currentTopicIndex: updatedTopicIndex,
      currentDifficulty: updatedDifficulty,
      history: [
        ...state.history,
        { question: currentQuestion, answer: answerText, evaluation }
      ]
    };

    const isCompleted = updatedQuestionIndex > 8;

    let nextQuestion: GeneratedQuestion | null = null;
    if (!isCompleted) {
      nextQuestion = await AIInterviewEngine.generateQuestion(updatedState, evaluation);
    } else {
      // Mark session complete in DB
      const session = await DatabaseService.getSession(sessionId);
      if (session) {
        session.status = 'completed';
        session.completed_at = new Date().toISOString();
        await DatabaseService.saveSession(session);
      }
    }

    return NextResponse.json({
      success: true,
      evaluation,
      nextQuestion,
      isCompleted,
      updatedState
    });
  } catch (error: any) {
    console.error('[API Interview Answer Error]:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to submit answer' }, { status: 500 });
  }
}
