import { DatabaseService } from '../db/db';
import { DEMO_CANDIDATE } from '../demo/demo-candidate';

export interface MCPRequest {
  jsonrpc: '2.0';
  id: string | number;
  method: string;
  params?: any;
}

export interface MCPResponse {
  jsonrpc: '2.0';
  id: string | number;
  result?: any;
  error?: {
    code: number;
    message: string;
    data?: any;
  };
}

export class CandidateMCPAdapter {
  /**
   * List available candidate context MCP tools
   */
  static listTools() {
    return [
      {
        name: 'get_candidate_profile',
        description: 'Retrieves candidate profile, target role, experience level, and readiness score.',
        parameters: { type: 'object', properties: { candidate_id: { type: 'string' } }, required: ['candidate_id'] }
      },
      {
        name: 'get_project_details',
        description: 'Retrieves candidate project list, tech stacks, and architecture summaries.',
        parameters: { type: 'object', properties: { candidate_id: { type: 'string' } }, required: ['candidate_id'] }
      },
      {
        name: 'get_skill_evidence',
        description: 'Retrieves candidate skill breakdown, confidence %, strengths, and verified evidence quotes.',
        parameters: { type: 'object', properties: { candidate_id: { type: 'string' }, topic: { type: 'string' } } }
      },
      {
        name: 'search_candidate_knowledge',
        description: 'Searches candidate uploaded document chunks and evidence knowledge base using semantic query.',
        parameters: { type: 'object', properties: { candidate_id: { type: 'string' }, query: { type: 'string' } }, required: ['query'] }
      },
      {
        name: 'get_previous_answers',
        description: 'Retrieves candidate prior interview question history, answers, and evaluation metrics.',
        parameters: { type: 'object', properties: { session_id: { type: 'string' } }, required: ['session_id'] }
      },
      {
        name: 'get_learning_progress',
        description: 'Retrieves 31-day ABTalks cohort learning progress and competency scores.',
        parameters: { type: 'object', properties: { candidate_id: { type: 'string' } }, required: ['candidate_id'] }
      }
    ];
  }

  /**
   * Execute JSON-RPC MCP Tool Request
   */
  static async handleRequest(request: MCPRequest): Promise<MCPResponse> {
    const { id, method, params } = request;

    if (method === 'tools/list') {
      return { jsonrpc: '2.0', id, result: { tools: this.listTools() } };
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const args = params?.arguments || {};
      const cid = args.candidate_id || DEMO_CANDIDATE.id;

      try {
        let toolOutput: any = null;

        switch (toolName) {
          case 'get_candidate_profile': {
            const candidate = await DatabaseService.getCandidate(cid) || DEMO_CANDIDATE;
            toolOutput = {
              name: candidate.name,
              email: candidate.email,
              target_role: candidate.target_role,
              experience_level: candidate.experience_level,
              readiness_score: candidate.readiness_score
            };
            break;
          }
          case 'get_project_details': {
            toolOutput = DEMO_CANDIDATE.projects;
            break;
          }
          case 'get_skill_evidence': {
            const topic = args.topic;
            toolOutput = topic
              ? DEMO_CANDIDATE.skills.filter(s => s.topic === topic)
              : DEMO_CANDIDATE.skills;
            break;
          }
          case 'search_candidate_knowledge': {
            const query = (args.query || '').toLowerCase();
            toolOutput = DEMO_CANDIDATE.document_chunks.filter(c =>
              c.content.toLowerCase().includes(query) || c.topic.toLowerCase().includes(query)
            );
            break;
          }
          case 'get_previous_answers': {
            const sid = args.session_id || 'session-demo';
            const questions = await DatabaseService.getSessionQuestions(sid);
            const evaluations = await DatabaseService.getSessionEvaluations(sid);
            toolOutput = { questions, evaluations };
            break;
          }
          case 'get_learning_progress': {
            toolOutput = {
              cohort: 'ABTalks 31-Day Enterprise AI Cohort',
              completed_modules: 7,
              readiness_score: DEMO_CANDIDATE.readiness_score,
              skills: DEMO_CANDIDATE.skills
            };
            break;
          }
          default:
            return {
              jsonrpc: '2.0',
              id,
              error: { code: -32601, message: `Method or Tool '${toolName}' not found` }
            };
        }

        return {
          jsonrpc: '2.0',
          id,
          result: { content: [{ type: 'text', text: JSON.stringify(toolOutput, null, 2) }] }
        };
      } catch (err: any) {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32000, message: err.message || 'Internal MCP Adapter error' }
        };
      }
    }

    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unsupported method '${method}'` }
    };
  }
}
