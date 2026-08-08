import { NextRequest, NextResponse } from 'next/server';
import { DocumentIngestionPipeline } from '@/lib/ingestion/ingestion';
import { DatabaseService } from '@/lib/db/db';
import { DEMO_CANDIDATE } from '@/lib/demo/demo-candidate';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get('name') as string || 'Candidate';
    const email = formData.get('email') as string || 'candidate@abtalks.ai';
    const targetRole = formData.get('target_role') as string || 'AI Engineer';
    const experienceLevel = formData.get('experience_level') as string || 'Intermediate';
    const githubUrl = formData.get('github_url') as string || '';

    const candidateId = `cand-${Date.now()}`;
    const candidate = {
      id: candidateId,
      name,
      email,
      target_role: targetRole,
      experience_level: experienceLevel,
      github_url: githubUrl,
      readiness_score: 75,
      created_at: new Date().toISOString()
    };

    await DatabaseService.saveCandidate(candidate);

    // Extract uploaded files
    const files = formData.getAll('documents') as File[];
    const allChunks: any[] = [];

    for (const file of files) {
      if (file && file.name) {
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const extractedText = await DocumentIngestionPipeline.extractText(buffer, file.name, file.type);
        const docId = `doc-${Date.now()}-${Math.floor(Math.random()*1000)}`;

        const chunks = DocumentIngestionPipeline.chunkDocument(
          extractedText,
          candidateId,
          docId,
          file.name
        );
        allChunks.push(...chunks);
      }
    }

    if (allChunks.length > 0) {
      await DatabaseService.saveDocumentChunks(candidateId, allChunks);
    } else {
      // Seed with baseline evidence if no files were attached
      await DatabaseService.saveDocumentChunks(candidateId, DEMO_CANDIDATE.document_chunks);
    }

    return NextResponse.json({
      success: true,
      candidate,
      chunksProcessed: allChunks.length > 0 ? allChunks.length : DEMO_CANDIDATE.document_chunks.length,
      message: 'Candidate engineering journey analyzed successfully.'
    });
  } catch (error: any) {
    console.error('[API Onboard Error]:', error);
    return NextResponse.json({ success: false, error: error.message || 'Onboarding failed' }, { status: 500 });
  }
}
