import { NextRequest, NextResponse } from 'next/server';
import { CandidateMCPAdapter, MCPRequest } from '@/lib/mcp/mcp-adapter';

export async function POST(req: NextRequest) {
  try {
    const request = await req.json() as MCPRequest;
    const response = await CandidateMCPAdapter.handleRequest(request);
    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: 'Parse error or invalid JSON-RPC payload' }
    }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'online',
    protocol: 'Model Context Protocol (MCP) v1.0',
    server: 'ABTalks Candidate Context MCP Server',
    tools: CandidateMCPAdapter.listTools()
  });
}
