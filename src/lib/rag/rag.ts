import { ABTALKS_CURRICULUM, CurriculumTopic } from '../curriculum/curriculum';
import { DatabaseService } from '../db/db';
import { GeminiAIService } from '../ai/gemini';
import { DEMO_CANDIDATE } from '../demo/demo-candidate';

export interface RetrievedContext {
  curriculumTopic?: CurriculumTopic;
  candidateEvidence: any[];
  documentChunks: any[];
  previousAnswers: any[];
  relevanceScore: number;
  assembledContextText: string;
}

export class RAGEngine {
  /**
   * Calculate Cosine Similarity between two 768-dim vector arrays
   */
  static cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  /**
   * Retrieve multi-source knowledge context for a query / candidate competency
   */
  static async retrieveContext(
    candidateId: string,
    topicKey: string,
    queryText: string
  ): Promise<RetrievedContext> {
    // 1. Fetch Curriculum Topic
    const curriculumTopic = ABTALKS_CURRICULUM[topicKey] || ABTALKS_CURRICULUM['rag'];

    // 2. Fetch Candidate Document Chunks (DB or Demo)
    let chunks = await DatabaseService.getDocumentChunks(candidateId);
    if (chunks.length === 0 && (candidateId === DEMO_CANDIDATE.id || candidateId === 'demo')) {
      chunks = DEMO_CANDIDATE.document_chunks;
    }

    // Filter relevant document chunks by topic and keyword query similarity
    const queryLower = queryText.toLowerCase();
    const rankedChunks = chunks
      .map(chunk => {
        const textLower = chunk.content.toLowerCase();
        let matchScore = chunk.topic === topicKey ? 0.4 : 0.1;
        if (textLower.includes(queryLower)) matchScore += 0.4;
        queryLower.split(/\s+/).forEach(term => {
          if (term.length > 3 && textLower.includes(term)) matchScore += 0.1;
        });
        return { ...chunk, score: Math.min(matchScore, 0.99) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    // 3. Fetch Candidate Evidence (DB or Demo)
    let candidateSkills = await DatabaseService.getSkills(candidateId);
    if (candidateSkills.length === 0 && (candidateId === DEMO_CANDIDATE.id || candidateId === 'demo')) {
      candidateSkills = DEMO_CANDIDATE.skills;
    }

    let evidenceList = DEMO_CANDIDATE.evidence.filter(e => e.skill_topic === topicKey);

    // 4. Assemble Grounded Context Text
    const contextParts: string[] = [];

    contextParts.push(`=== ABTALKS CURRICULUM (${curriculumTopic.title}) ===`);
    contextParts.push(`Fundamental Concepts: ${curriculumTopic.concepts.fundamental.join('; ')}`);
    contextParts.push(`Intermediate Concepts: ${curriculumTopic.concepts.intermediate.join('; ')}`);
    contextParts.push(`Advanced Concepts: ${curriculumTopic.concepts.advanced.join('; ')}`);
    contextParts.push(`Engineering Trade-offs: ${curriculumTopic.tradeoffs.join('; ')}`);
    contextParts.push(`Scenario Questions: ${curriculumTopic.scenarioQuestions.join('; ')}`);

    if (rankedChunks.length > 0) {
      contextParts.push(`\n=== CANDIDATE PROJECT EVIDENCE (${rankedChunks.length} Chunks Retrieved) ===`);
      rankedChunks.forEach((c, idx) => {
        contextParts.push(`[Chunk ${idx + 1} - ${c.source_name}]: ${c.content}`);
      });
    }

    if (evidenceList.length > 0) {
      contextParts.push(`\n=== CANDIDATE KNOWN EVIDENCE & GAPS ===`);
      evidenceList.forEach(e => {
        contextParts.push(`Evidence: "${e.evidence_text}"`);
        if (e.gap_analysis) contextParts.push(`Identified Gap: "${e.gap_analysis}"`);
      });
    }

    return {
      curriculumTopic,
      candidateEvidence: evidenceList,
      documentChunks: rankedChunks,
      previousAnswers: [],
      relevanceScore: rankedChunks.length > 0 ? 0.92 : 0.75,
      assembledContextText: contextParts.join('\n')
    };
  }
}
