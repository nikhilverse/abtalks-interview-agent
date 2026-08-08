import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export interface ProcessedDocument {
  id: string;
  candidate_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  category: string;
  extracted_text: string;
  chunks: DocumentChunk[];
}

export interface DocumentChunk {
  id: string;
  candidate_id: string;
  document_id: string;
  project_id?: string;
  topic: string;
  source_name: string;
  page_number?: number;
  content: string;
  metadata: {
    chunk_index: number;
    char_count: number;
  };
}

export class DocumentIngestionPipeline {
  /**
   * Extract raw text from uploaded Buffer according to file type
   */
  static async extractText(buffer: Buffer, fileName: string, fileType: string): Promise<string> {
    const ext = fileName.split('.').pop()?.toLowerCase() || '';

    try {
      if (ext === 'pdf' || fileType.includes('pdf')) {
        const parsed = await pdfParse(buffer);
        return parsed.text || '';
      }

      if (ext === 'docx' || fileType.includes('officedocument')) {
        const result = await mammoth.extractRawText({ buffer });
        return result.value || '';
      }

      if (ext === 'txt' || ext === 'md' || fileType.includes('text') || fileType.includes('markdown')) {
        return buffer.toString('utf-8');
      }

      // Default string decoding fallback
      return buffer.toString('utf-8');
    } catch (err) {
      console.warn(`[DocumentIngestion] Text extraction warning for ${fileName}:`, err);
      return buffer.toString('utf-8');
    }
  }

  /**
   * Classify document topic into ABTalks AI cohort competencies
   */
  static classifyTopic(text: string, fileName: string): string {
    const lower = (text + ' ' + fileName).toLowerCase();
    if (lower.includes('rag') || lower.includes('retrieval') || lower.includes('embedding') || lower.includes('rerank')) return 'rag';
    if (lower.includes('vector') || lower.includes('pinecone') || lower.includes('pgvector') || lower.includes('hnsw') || lower.includes('qdrant')) return 'vector_dbs';
    if (lower.includes('prompt') || lower.includes('system prompt') || lower.includes('few-shot') || lower.includes('cot')) return 'prompt_engineering';
    if (lower.includes('agent') || lower.includes('react') || lower.includes('multi-agent') || lower.includes('langgraph')) return 'agentic_ai';
    if (lower.includes('mcp') || lower.includes('model context protocol') || lower.includes('json-rpc')) return 'mcp';
    if (lower.includes('deploy') || lower.includes('docker') || lower.includes('vercel') || lower.includes('serverless') || lower.includes('fastapi')) return 'ai_deployment';
    if (lower.includes('production') || lower.includes('latency') || lower.includes('eval') || lower.includes('ragas') || lower.includes('cost')) return 'production_systems';
    return 'system_design';
  }

  /**
   * Chunk extracted text into semantic segments with overlap & metadata
   */
  static chunkDocument(
    extractedText: string,
    candidateId: string,
    documentId: string,
    sourceName: string,
    chunkSize = 512,
    chunkOverlap = 64
  ): DocumentChunk[] {
    const cleanedText = extractedText.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    if (!cleanedText) return [];

    const words = cleanedText.split(/\s+/);
    const chunks: DocumentChunk[] = [];
    const topic = this.classifyTopic(cleanedText, sourceName);

    let currentIndex = 0;
    let chunkCounter = 0;

    while (currentIndex < words.length) {
      const chunkWords = words.slice(currentIndex, currentIndex + chunkSize);
      const chunkText = chunkWords.join(' ');

      if (chunkText.trim().length > 20) {
        chunks.push({
          id: `${documentId}-chunk-${chunkCounter}`,
          candidate_id: candidateId,
          document_id: documentId,
          topic,
          source_name: sourceName,
          content: chunkText,
          metadata: {
            chunk_index: chunkCounter,
            char_count: chunkText.length,
          }
        });
        chunkCounter++;
      }

      currentIndex += (chunkSize - chunkOverlap);
      if (chunkWords.length < chunkSize) break;
    }

    return chunks;
  }
}
