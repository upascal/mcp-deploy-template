/**
 * Cloudflare Worker entry point for mcp-deploy.
 *
 * This wraps the transport-agnostic MCP library (packages/mcp) in a
 * Cloudflare Worker with Durable Objects. Authentication is handled
 * by mcp-deploy at deploy time — you don't need to add auth here.
 */

import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerTools } from "my-mcp";

type Env = {
  MCP_OBJECT: DurableObjectNamespace;
  // Add your secret env vars here — must match mcp-deploy.json secrets
  // Example:
  // API_KEY: string;
  // LIBRARY_ID: string;
};

// Durable Object class — name must match durableObjectClassName in mcp-deploy.json
export class MyMCP extends McpAgent<Env> {
  server = new McpServer({
    name: "my-mcp-server",
    version: "0.1.0",
  });

  async init() {
    registerTools(this.server, {
      // Pass env vars to the library here:
      // apiKey: this.env.API_KEY,
      // libraryId: this.env.LIBRARY_ID,
    });
  }
}

// Worker fetch handler
export default {
  fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);

    // Health check endpoint — mcp-deploy uses this to verify the worker is alive
    if (url.pathname === "/") {
      return Response.json({
        name: "my-mcp-server",
        version: "0.1.0",
        status: "ok",
      });
    }

    // MCP protocol handler — mcp-deploy wraps this with auth at deploy time
    return (MyMCP.serve("/mcp") as any).fetch(request, env, ctx);
  },
};
