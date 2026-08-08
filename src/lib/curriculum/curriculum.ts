export interface CurriculumTopic {
  id: string;
  title: string;
  description: string;
  concepts: {
    fundamental: string[];
    intermediate: string[];
    advanced: string[];
  };
  tradeoffs: string[];
  commonMistakes: string[];
  scenarioQuestions: string[];
  productionConsiderations: string[];
}

export const ABTALKS_CURRICULUM: Record<string, CurriculumTopic> = {
  rag: {
    id: 'rag',
    title: 'Retrieval-Augmented Generation (RAG)',
    description: 'Architecture and engineering behind grounding LLM responses in proprietary external knowledge bases.',
    concepts: {
      fundamental: [
        'Document parsing and text extraction',
        'Fixed vs dynamic chunking strategies (chunk size, overlap)',
        'Dense vector embeddings vs sparse keyword search',
        'Top-K vector similarity search'
      ],
      intermediate: [
        'Hybrid search (Combining BM25 / Sparse & Dense Vector Search with Reciprocal Rank Fusion)',
        'Cross-encoder reranking (Cohere, BGE Reranker)',
        'Query transformation (Sub-queries, Hypothetical Document Embeddings - HyDE)',
        'Context window optimization & chunk token budgeting'
      ],
      advanced: [
        'Retrieval evaluation frameworks (RAGAS: Faithfulness, Answer Relevance, Context Precision, Context Recall)',
        'GraphRAG & Knowledge Graph integrations for multi-hop reasoning',
        'Self-reflective RAG and Corrective RAG (CRAG) with dynamic web fallback',
        'Hierarchical document index tree structures (LlamaIndex Parent-Child retriever)'
      ]
    },
    tradeoffs: [
      'Small chunks (high precision, low context) vs Large chunks (high context, query dilution)',
      'Vector similarity speed vs Cross-encoder reranking latency (adding 100-200ms per call)',
      'Real-time document embedding indexing vs Async background batch indexing pipelines'
    ],
    commonMistakes: [
      'Ignoring overlap when chunking, causing broken context across chunk boundaries',
      'Relying solely on vector search for exact ID/keyword code queries where BM25 outperforms dense embeddings',
      'Failing to measure context recall & context precision before tweaking prompt parameters'
    ],
    scenarioQuestions: [
      'You have 1 million technical documentation pages, 100 concurrent user queries per second, and a 200ms latency SLA budget. How would you design your RAG pipeline?',
      'Your RAG assistant hallucinated an answer using irrelevant retrieved contexts. How do you diagnose whether it is an embedding mismatch or a reranking failure?'
    ],
    productionConsiderations: [
      'Cache frequent query vector embeddings using Redis or In-memory LRU',
      'Implement context compression to trim filler sentences before prompt assembly',
      'Set strict confidence thresholds on similarity scores to prevent injecting noise'
    ]
  },

  vector_dbs: {
    id: 'vector_dbs',
    title: 'Vector Databases & Indexing',
    description: 'High-performance vector storage, ANN indexing algorithms, HNSW graphs, and schema design.',
    concepts: {
      fundamental: [
        'Vector spaces, dimensions, and distance metrics (Cosine Similarity, Euclidean L2, Dot Product)',
        'Exact Nearest Neighbor (KNN) vs Approximate Nearest Neighbor (ANN)',
        'Vector normalization and indexing tradeoffs'
      ],
      intermediate: [
        'HNSW (Hierarchical Navigable Small World) graph topology (M parameter, efConstruction, efSearch)',
        'IVF (Inverted File Index) & Product Quantization (PQ) compression',
        'Managed vector services (Pinecone, Qdrant) vs Relational extensions (pgvector)'
      ],
      advanced: [
        'Filtered vector search algorithms: Pre-filtering (filtered HNSW), Post-filtering, Single-stage filtered index',
        'pgvector index tuning: HNSW vs IVFFlat, m & ef_construction parameters in PostgreSQL',
        'Multi-vector retrieval (ColBERT late interaction models)'
      ]
    },
    tradeoffs: [
      'Managed Pinecone/Qdrant (zero operational overhead, higher cost) vs pgvector (unified PostgreSQL DB, higher maintenance at scale)',
      'HNSW (blazing fast retrieval speed, high RAM consumption) vs IVF (lower memory footprint, slower recall accuracy)'
    ],
    commonMistakes: [
      'Using Cosine Distance metric with unnormalized vectors or mixing Distance Metrics with Dot Product',
      'Creating IVFFlat index with insufficient sample vectors (< 10,000 rows), leading to terrible search quality',
      'Over-indexing embedding tables with high dimensions without evaluating memory constraints'
    ],
    scenarioQuestions: [
      'Why would an enterprise choose pgvector over a dedicated vector database like Pinecone or Qdrant?',
      'When your vector database memory usage exceeds RAM capacity, how do you adjust indexing params without degrading recall below 90%?'
    ],
    productionConsiderations: [
      'Pre-calculate and store metadata fields alongside vectors for fast single-pass SQL filtering',
      'Monitor index build time and memory usage during bulk background insertions'
    ]
  },

  prompt_engineering: {
    id: 'prompt_engineering',
    title: 'Prompt Engineering & System Directives',
    description: 'Techniques for robust LLM control, structured output formatting, and prompt optimization.',
    concepts: {
      fundamental: [
        'System prompt design, instruction hierarchy, role definitions',
        'Zero-shot, Few-shot prompting with golden exemplars',
        'Temperature, Top-P, Top-K, Frequency/Presence penalty tuning'
      ],
      intermediate: [
        'Chain-of-Thought (CoT) and Step-by-Step reasoning prompts',
        'Structured output enforcement (JSON Schema, System Instructions, Response Schemas)',
        'Prompt injection defense (delimiter isolation, input sanitization, instruction guards)'
      ],
      advanced: [
        'DSPy automated prompt optimization & instruction tuning',
        'Dynamic context injection with prompt templates',
        'Metaprompting and LLM-as-a-Judge evaluation techniques'
      ]
    },
    tradeoffs: [
      'Verbally instructing format in text vs Enforcing JSON Schema via native API parameters',
      'Extensive system prompts (higher accuracy, higher token cost and latency) vs Minimal concise system prompts'
    ],
    commonMistakes: [
      'Relying on "Please answer in JSON" instead of native schema validation features',
      'Allowing unparsed candidate input to escape prompt delimiters, creating prompt injection vulnerabilities'
    ],
    scenarioQuestions: [
      'How do you design a system prompt for a technical interviewer agent that prevents candidates from tricking it into giving away answers?',
      'How would you debug an intermittent JSON parsing error when extracting structured metrics from an LLM response?'
    ],
    productionConsiderations: [
      'Version control system prompts in codebase or prompt management registry',
      'Log prompt token usage and latency metrics per request'
    ]
  },

  agentic_ai: {
    id: 'agentic_ai',
    title: 'Agentic AI & Multi-Agent Systems',
    description: 'Autonomous reasoning, goal decomposition, tool execution loops, and multi-agent coordination.',
    concepts: {
      fundamental: [
        'ReAct pattern (Reasoning + Acting execution loop)',
        'Tool definition schemas (Function Calling, parameter definitions, tool return payloads)',
        'State persistence and agent memory models (short-term buffer vs long-term vector/DB memory)'
      ],
      intermediate: [
        'Agentic reflection loops and self-correction before output emission',
        'Multi-agent architectures (Supervisor-Worker, Task Routing, Hierarchical delegation)',
        'Human-in-the-loop (HITL) pause, resume, and intervention mechanisms'
      ],
      advanced: [
        'Graph-based agent orchestrations (LangGraph / Custom State Graphs with conditional edges)',
        'Autonomous goal decomposition and plan execution monitoring',
        'Agent failure recovery strategies (fallback tools, retry loops with error feedback)'
      ]
    },
    tradeoffs: [
      'Single agent with multiple tools (simpler, potential tool selection confusion) vs Dedicated multi-agent network (modular, higher latency/cost)',
      'Autonomous execution (faster) vs Human approval loops (safer)'
    ],
    commonMistakes: [
      'Infinite execution loops caused by unconstrained agent retry conditions',
      'Failing to handle tool execution timeouts or tool error outputs gracefully inside agent memory state'
    ],
    scenarioQuestions: [
      'Your AI Interview Agent needs to evaluate a candidate, retrieve project evidence, and dynamically adapt difficulty. How would you structure its state machine and agent tool loop?',
      'How do you prevent an agent from getting trapped in an infinite execution loop when a tool API returns an error?'
    ],
    productionConsiderations: [
      'Enforce maximum iteration bounds on all autonomous agent loops',
      'Log structured execution trajectories (thought process, tool calls, inputs, outputs)'
    ]
  },

  mcp: {
    id: 'mcp',
    title: 'Model Context Protocol (MCP)',
    description: 'Standardized open protocol connecting AI models to external data sources, tools, and application contexts.',
    concepts: {
      fundamental: [
        'Model Context Protocol architectural architecture (Host, Client, Server)',
        'MCP Core Primitives: Resources, Tools, and Prompts',
        'JSON-RPC 2.0 transport mechanisms (stdio and SSE / HTTP)'
      ],
      intermediate: [
        'Building custom MCP Servers for candidate background and knowledge retrieval',
        'Resource URI schemas (`candidate://profile/123`, `project://docs/readme`)',
        'Tool exposure (`get_candidate_profile`, `search_candidate_knowledge`)'
      ],
      advanced: [
        'Dynamic tool registration and discovery across multiple MCP servers',
        'Security scoping, authentication token pass-through, and access control in MCP',
        'Integrating MCP adapters into LLM agent orchestration loops'
      ]
    },
    tradeoffs: [
      'Direct bespoke API calls (custom, tightly coupled) vs MCP protocol integration (standardized, client-agnostic, reusable)',
      'stdio local transport (simple, single machine) vs SSE/HTTP remote transport (distributed, requires auth & web transport)'
    ],
    commonMistakes: [
      'Hardcoding API responses instead of returning proper JSON-RPC formatted responses',
      'Not exposing proper metadata description schemas on MCP tools, confusing LLM tool callers'
    ],
    scenarioQuestions: [
      'How does MCP simplify connecting an AI Technical Interviewer agent to multiple internal candidate storage backends?',
      'If you were to implement an MCP candidate adapter, what tools and resources would you expose to the interviewer model?'
    ],
    productionConsiderations: [
      'Schema validate all MCP JSON-RPC payloads before execution',
      'Implement graceful tool degradation if an MCP server connection experiences network latency'
    ]
  },

  ai_deployment: {
    id: 'ai_deployment',
    title: 'AI System Deployment & Infrastructure',
    description: 'Deploying full-stack AI applications, API key security, streaming responses, and cloud infrastructure.',
    concepts: {
      fundamental: [
        'Serverless vs Persistent server deployment for AI apps',
        'Client-side vs Server-side API execution (preventing key leaks)',
        'Environment variable management and build-time vs runtime configs'
      ],
      intermediate: [
        'Streaming LLM responses to frontend via Server-Sent Events (SSE) / ReadableStreams',
        'Next.js Server Actions & API Route optimizations for long-running AI requests',
        'Edge deployment considerations and cold start mitigation'
      ],
      advanced: [
        'Rate limiting, user throttling, and token quota enforcement (Upstash Redis / Token Bucket)',
        'Asynchronous job queues (BullMQ / QStash) for background document parsing and embedding',
        'Vercel enterprise deployment patterns for AI serverless workloads'
      ]
    },
    tradeoffs: [
      'Serverless API routes (scalable, low cost when idle, function timeout limits) vs Dedicated Node server (no timeouts, higher base cost)',
      'Synchronous client waiting vs Asynchronous background task processing with webhooks'
    ],
    commonMistakes: [
      'Exposing secret AI API keys in client-side React code (`NEXT_PUBLIC_` misuse)',
      'Triggering heavy 30-second document parsing inside synchronous Next.js API routes, resulting in HTTP 504 timeouts'
    ],
    scenarioQuestions: [
      'Your AI interviewer document upload takes 25 seconds to parse and embed. How do you deploy this on Vercel without hitting serverless execution timeouts?',
      'How do you secure candidate document storage while allowing serverless API functions access to build embeddings?'
    ],
    productionConsiderations: [
      'Use streaming UI responses to improve perceived latency during question generation',
      'Implement client-side fallback retries with exponential backoff on API errors'
    ]
  },

  production_systems: {
    id: 'production_systems',
    title: 'Production AI Engineering & Observability',
    description: 'Monitoring, cost tracking, evaluation, latency optimization, and reliability in real-world AI systems.',
    concepts: {
      fundamental: [
        'AI Application cost calculation (Input vs Output token pricing models)',
        'Latency breakdowns: Time to First Token (TTFT) vs Generation Speed',
        'Fallback strategies when primary model provider returns 5xx errors'
      ],
      intermediate: [
        'Observability tools (LangSmith, Helicone, OpenTelemetry tracing for AI workflows)',
        'Semantic caching strategies to avoid duplicate LLM inferences',
        'Data privacy, PII redacting, and candidate data isolation'
      ],
      advanced: [
        'Continuous evaluation pipelines & automated golden test sets',
        'A/B testing candidate prompt variations and model generation benchmarks',
        'Load testing AI applications under high concurrent candidate interview sessions'
      ]
    },
    tradeoffs: [
      'Higher quality model (e.g. Gemini Pro / Claude Opus, higher latency and cost) vs Faster smaller model (e.g. Gemini Flash, low cost, sub-second response)',
      'Logging full prompt text for debugging vs PII candidate privacy compliance'
    ],
    commonMistakes: [
      'Failing to monitor token consumption, leading to unexpected cloud bills',
      'Not implementing model fallbacks, causing app downtime during LLM API outages'
    ],
    scenarioQuestions: [
      'How do you balance interview responsiveness (low latency) with technical depth (high quality LLM reasoning) in a production interviewer application?',
      'What telemetry metrics would you collect to evaluate whether the AI interviewer is asking high-quality technical questions?'
    ],
    productionConsiderations: [
      'Isolate all candidate data by user_id and enforce tenant level boundaries',
      'Track model execution latency, token counts, and accuracy scores per interview'
    ]
  }
};
