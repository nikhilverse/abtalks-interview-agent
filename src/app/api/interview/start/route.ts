import { NextRequest, NextResponse } from 'next/server';
import { AIInterviewEngine } from '@/lib/interview/interview-engine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const candidateId = body.candidate_id || 'alex-morgan-demo-001';
    const mode = body.mode || 'Cohort Interview';

    const state = await AIInterviewEngine.startSession(candidateId, mode);
    const firstQuestion = await AIInterviewEngine.generateQuestion(state);

    return NextResponse.json({
      success: true,
      sessionId: state.sessionId,
      question: firstQuestion,
      state
    });
  } catch (error: any) {
    console.error('[API Interview Start Error]:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to start interview' }, { status: 500 });
  }
}
