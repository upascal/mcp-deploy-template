/**
 * Transport-agnostic MCP tools library.
 *
 * This package defines your MCP tools without any transport dependency,
 * so you can reuse them with Cloudflare Workers (via mcp-deploy),
 * stdio, or any other MCP transport.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

/**
 * Configuration passed from the environment/secrets.
 * Add fields here that match your mcp-deploy.json secrets.
 *
 * Example:
 *   export interface MyMcpConfig {
 *     apiKey: string;
 *     libraryId: string;
 *   }
 */
export interface MyMcpConfig {
  // Add your config fields here
}

/**
 * Register all MCP tools on the given server.
 *
 * This is the main entry point — add your tools inside this function.
 * Each tool gets a name, description, Zod input schema, and async handler.
 */
export function registerTools(
  server: McpServer,
  _config: MyMcpConfig
): void {
  // Example tool — replace with your own
  server.tool(
    "hello",
    "A simple hello world tool — replace this with your own tools",
    { name: z.string().describe("Name to greet") },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}!` }],
    })
  );

  // Add more tools here:
  //
  // server.tool(
  //   "my_tool",
  //   "Description of what this tool does",
  //   {
  //     param1: z.string().describe("First parameter"),
  //     param2: z.number().optional().describe("Optional second parameter"),
  //   },
  //   async ({ param1, param2 }) => {
  //     const result = await doSomething(param1, param2);
  //     return {
  //       content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
  //     };
  //   }
  // );
}
