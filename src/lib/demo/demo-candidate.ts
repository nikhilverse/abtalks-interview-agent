export const DEMO_CANDIDATE = {
  id: 'alex-morgan-demo-001',
  name: 'Alex Morgan',
  email: 'alex.morgan@abtalks.ai',
  target_role: 'AI Engineer / Senior RAG Systems Architect',
  experience_level: 'Intermediate (3 years Software Eng, 1 year AI Systems)',
  github_url: 'https://github.com/alexmorgan-ai/enterprise-rag-agent',
  readiness_score: 84,
  created_at: new Date().toISOString(),
  projects: [
    {
      id: 'proj-1',
      name: 'RAG Knowledge Assistant',
      description: 'Production RAG assistant indexing 50,000 enterprise PDF manuals using Hybrid BM25 + Pinecone vector search with Cohere cross-encoder reranking.',
      tech_stack: ['Next.js', 'Pinecone', 'Cohere Rerank', 'LangChain', 'Gemini API', 'pgvector'],
      architecture_summary: 'Asynchronous document ingestion worker chunks PDF files into 512-token segments with 50-token overlap, calculates embeddings using text-embedding-004, stores in Pinecone with metadata filters, and performs hybrid search combined with Cohere Rerank.'
    },
    {
      id: 'proj-2',
      name: 'MCP Productivity Agent',
      description: 'Autonomous multi-tool workspace agent implementing Model Context Protocol (MCP) to query PostgreSQL, GitHub APIs, and internal knowledge bases.',
      tech_stack: ['TypeScript', 'Model Context Protocol (MCP)', 'Node.js', 'PostgreSQL', 'Gemini Flash'],
      architecture_summary: 'Built standard MCP Server exposing database resources (sql://queries) and candidate tools (search_docs, execute_query). Uses ReAct tool-calling loop with schema-validated input constraints.'
    },
    {
      id: 'proj-3',
      name: 'Autonomous Research Agent',
      description: 'Multi-agent system that breaks down complex research prompts into sub-goals, conducts concurrent web retrieval, and synthesizes structured reports.',
      tech_stack: ['Python', 'Agentic AI', 'FastAPI', 'Redis', 'Docker'],
      architecture_summary: 'Supervisor agent delegates web search and PDF extraction tasks to dedicated worker agents with reflection feedback loops to eliminate hallucinated facts.'
    }
  ],
  skills: [
    {
      topic: 'rag',
      proficiency_level: 'Advanced',
      confidence_percentage: 88,
      strengths: ['Hybrid Search (BM25 + Dense Vectors)', 'Cross-Encoder Reranking', 'Context Chunking Strategies'],
      weaknesses: ['Retrieval Evaluation (RAGAS framework benchmarking)']
    },
    {
      topic: 'vector_dbs',
      proficiency_level: 'Advanced',
      confidence_percentage: 84,
      strengths: ['Pinecone Index Configuration', 'pgvector HNSW tuning', 'Distance Metrics'],
      weaknesses: ['Single-stage filtered vector search at scale']
    },
    {
      topic: 'prompt_engineering',
      proficiency_level: 'Expert',
      confidence_percentage: 92,
      strengths: ['Structured JSON Output Enforcement', 'System Prompt Design', 'Prompt Injection Defenses'],
      weaknesses: ['DSPy automated prompt compilation']
    },
    {
      topic: 'agentic_ai',
      proficiency_level: 'Intermediate',
      confidence_percentage: 78,
      strengths: ['ReAct Agent Tool Loops', 'Function Calling Schemas'],
      weaknesses: ['Multi-agent graph state synchronization']
    },
    {
      topic: 'mcp',
      proficiency_level: 'Advanced',
      confidence_percentage: 86,
      strengths: ['MCP Server Protocol Implementation', 'JSON-RPC Tool Handlers', 'Resource Schemas'],
      weaknesses: ['SSE Remote transport authentication']
    },
    {
      topic: 'ai_deployment',
      proficiency_level: 'Intermediate',
      confidence_percentage: 76,
      strengths: ['Serverless Edge Routes', 'Environment Secret Isolation'],
      weaknesses: ['Async Queue background job orchestration']
    },
    {
      topic: 'production_systems',
      proficiency_level: 'Intermediate',
      confidence_percentage: 75,
      strengths: ['Streaming LLM Responses', 'Token Cost Tracking'],
      weaknesses: ['Semantic Caching with Redis']
    }
  ],
  evidence: [
    {
      skill_topic: 'rag',
      evidence_text: 'Candidate implemented Pinecone vector retrieval with Cohere reranking in RAG Knowledge Assistant project README, achieving sub-300ms retrieval latency.',
      source_document: 'RAG_Knowledge_Assistant_README.md',
      gap_analysis: 'Candidate lacks explicit evidence of running RAGAS evaluation tests (Faithfulness & Answer Relevance scores).'
    },
    {
      skill_topic: 'vector_dbs',
      evidence_text: 'Documented selection rationale between Pinecone managed service vs pgvector based on initial read latency benchmarking.',
      source_document: 'Architecture_Tradeoffs_Notes.docx',
      gap_analysis: 'Did not explain memory impact when tuning pgvector m & ef_construction parameters.'
    },
    {
      skill_topic: 'mcp',
      evidence_text: 'Created complete TypeScript MCP Server adapter exposing candidate context tools and custom JSON-RPC schema endpoints.',
      source_document: 'MCP_Productivity_Agent_Docs.md',
      gap_analysis: 'Has not implemented remote SSE transport security tokens.'
    }
  ],
  document_chunks: [
    {
      id: 'chunk-1',
      candidate_id: 'alex-morgan-demo-001',
      topic: 'rag',
      source_name: 'RAG_Knowledge_Assistant_README.md',
      content: 'In our RAG Knowledge Assistant, we chunked PDF manuals into 512-token segments with 50-token overlap. We used Pinecone as our managed vector database for high concurrency. To prevent vector noise, we piped Top-20 vector search results through Cohere Cross-Encoder Reranker to yield Top-5 precise contexts.'
    },
    {
      id: 'chunk-2',
      candidate_id: 'alex-morgan-demo-001',
      topic: 'vector_dbs',
      source_name: 'Architecture_Tradeoffs_Notes.docx',
      content: 'We evaluated pgvector on PostgreSQL vs Pinecone. We selected Pinecone for the first iteration due to its managed serverless index and instant indexing latency, although pgvector was considered for unified SQL queries.'
    },
    {
      id: 'chunk-3',
      candidate_id: 'alex-morgan-demo-001',
      topic: 'mcp',
      source_name: 'MCP_Productivity_Agent_Docs.md',
      content: 'The MCP Productivity Agent implements Model Context Protocol (MCP) v1.0. It exposes tools `get_candidate_profile`, `get_project_details`, and `search_candidate_knowledge` over stdio transport. All responses strictly validate against JSON-RPC 2.0.'
    },
    {
      id: 'chunk-4',
      candidate_id: 'alex-morgan-demo-001',
      topic: 'agentic_ai',
      source_name: 'Autonomous_Research_Agent_System.md',
      content: 'Our Autonomous Research Agent uses a ReAct pattern where the supervisor model plans sub-queries, invokes web retrieval tools, checks output consistency, and synthesizes a final markdown summary.'
    }
  ]
};
