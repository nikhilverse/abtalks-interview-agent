import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = apiKey && !apiKey.includes('placeholder') ? new GoogleGenerativeAI(apiKey) : null;

export class GeminiAIService {
  /**
   * Execute prompt with Gemini 1.5/2.5 Flash model
   */
  static async generateText(prompt: string, systemInstruction?: string): Promise<string> {
    if (!genAI) {
      console.warn('[GeminiAI] Using fallback simulation (GEMINI_API_KEY not configured)');
      return '';
    }

    try {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction,
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('[GeminiAI] Generation error:', error);
      return '';
    }
  }

  /**
   * Enforce Structured JSON Generation
   */
  static async generateJSON<T>(prompt: string, systemInstruction?: string): Promise<T | null> {
    if (!genAI) return null;

    try {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: { responseMimeType: 'application/json' },
        systemInstruction,
      });

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return JSON.parse(text) as T;
    } catch (error) {
      console.error('[GeminiAI] JSON parsing error:', error);
      return null;
    }
  }

  /**
   * Generate simple vector embedding or fallback frequency vector
   */
  static async generateEmbedding(text: string): Promise<number[]> {
    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });
        const result = await model.embedContent(text);
        return result.embedding.values;
      } catch (err) {
        console.warn('[GeminiAI] Embedding fallback used:', err);
      }
    }

    // High-performance deterministic fallback embedding (768 dimensions)
    const vector = new Array(768).fill(0);
    const cleaned = text.toLowerCase().replace(/[^a-z0-9\s]/g, '');
    const words = cleaned.split(/\s+/);

    words.forEach((word, idx) => {
      let hash = 0;
      for (let i = 0; i < word.length; i++) {
        hash = (hash << 5) - hash + word.charCodeAt(i);
        hash |= 0;
      }
      const pos = Math.abs(hash) % 768;
      vector[pos] += 1 / (idx + 1);
    });

    // Normalize
    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0)) || 1;
    return vector.map(val => val / magnitude);
  }
}
