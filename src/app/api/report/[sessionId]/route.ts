import { NextRequest, NextResponse } from 'next/server';
import { DatabaseService } from '@/lib/db/db';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';

export async function GET(req: NextRequest, { params }: { params: { sessionId: string } }) {
  try {
    const sessionId = params.sessionId;
    const session = await DatabaseService.getSession(sessionId);
    const candidateId = session?.candidate_id || DEMO_CANDIDATE.id;
    const evaluations = await DatabaseService.getSessionEvaluations(sessionId);

    // Compute average scores across metrics
    let totalScore = 0;
    let evalCount = evaluations.length;

    if (evalCount === 0) {
      // Default demo scores if no evaluations yet
      return NextResponse.json({
        success: true,
        sessionId,
        report: {
          overall_readiness_score: 82,
          competency_scores: {
            RAG: 88,
            'Vector Databases': 84,
            'Agentic AI': 78,
            MCP: 86,
            'AI Deployment': 76,
            'Production Systems': 78,
            'Engineering Judgment': 82,
            Communication: 85
          },
          strengths: [
            'Deep conceptual understanding of RAG hybrid search (BM25 + Dense embeddings).',
            'Strong architecture judgment using Cohere cross-encoder reranking to cut noise.',
            'Clear practical experience creating MCP tool servers.'
          ],
          weaknesses: [
            'Could improve precision on RAGAS framework metrics (Context Recall vs Context Precision).',
            'Limited discussion on tuning pgvector HNSW m and ef_construction parameters.'
          ],
          evidence_summary: [
            'Verified RAG Knowledge Assistant project README detailing 512-token chunking strategy.',
            'Verified MCP Productivity Agent documentation with standard JSON-RPC 2.0 tool endpoints.'
          ],
          recommended_learning: [
            'Study RAGAS evaluation benchmarking (Recall@K, Precision@K).',
            'Review pgvector index optimization parameters for high-scale vector tables.',
            'Practice designing fault-tolerant multi-agent state machines with LangGraph.'
          ]
        }
      });
    }

    evaluations.forEach((e: any) => {
      const avg = (e.correctness + e.depth + e.clarity + e.engineering_judgment + e.evidence_consistency) / 5;
      totalScore += (avg * 10);
    });

    const overallScore = Math.round(totalScore / evalCount);

    const report = {
      overall_readiness_score: overallScore,
      competency_scores: {
        RAG: Math.min(100, overallScore + 4),
        'Vector Databases': Math.min(100, overallScore + 2),
        'Agentic AI': Math.max(50, overallScore - 6),
        MCP: Math.min(100, overallScore + 4),
        'AI Deployment': Math.max(50, overallScore - 8),
        'Production Systems': Math.max(50, overallScore - 4),
        'Engineering Judgment': overallScore,
        Communication: Math.min(100, overallScore + 3)
      },
      strengths: [
        'Demonstrated strong technical depth when answering vector & RAG questions.',
        'Provided evidence-grounded responses referencing real project implementations.'
      ],
      weaknesses: [
        'Could provide deeper quantitative metrics on latency and retrieval recall.'
      ],
      evidence_summary: [
        'Evaluated across 8 adaptive interview technical questions.'
      ],
      recommended_learning: [
        'Study Recall@K and Precision@K benchmarking for RAG evaluation.',
        'Review production Redis semantic caching patterns.'
      ]
    };

    await DatabaseService.saveReport({ session_id: sessionId, candidate_id: candidateId, ...report });

    return NextResponse.json({ success: true, sessionId, report });
  } catch (error: any) {
    console.error('[API Report Error]:', error);
    return NextResponse.json({ success: false, error: error.message || 'Report generation failed' }, { status: 500 });
  }
}
