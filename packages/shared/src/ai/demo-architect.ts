import type { AiEvent } from "./events";

export function createDemoArchitectEvents(
  prompt: string,
  runId = Date.now().toString()
): AiEvent[] {
  const id = (value: string) => `${value}-${runId}`;

  return [
    { type: "STATUS", message: `Understanding: ${prompt}` },
    { type: "STATUS", message: "Designing scalable architecture..." },

    {
      type: "CREATE_NODE",
      node: {
        id: id("ai-client"),
        label: "Web Client",
        technology: "Next.js",
        description: "User-facing application for interacting with the platform.",
        kind: "client",
        position: { x: 80, y: 180 },
        width: 280,
        height: 140,
      },
    },

    {
      type: "CREATE_NODE",
      node: {
        id: id("ai-api"),
        label: "API Gateway",
        technology: "REST / GraphQL",
        description: "Routes requests and centralizes authentication and rate limits.",
        kind: "api",
        position: { x: 440, y: 180 },
        width: 280,
        height: 140,
      },
    },

    {
      type: "CREATE_EDGE",
      edge: {
        id: id("ai-client-api"),
        source: id("ai-client"),
        target: id("ai-api"),
      },
    },

    {
      type: "CREATE_NODE",
      node: {
        id: id("ai-db"),
        label: "PostgreSQL",
        technology: "Relational Database",
        description: "Stores application data, users, projects, and generated specs.",
        kind: "database",
        position: { x: 800, y: 120 },
        width: 280,
        height: 140,
      },
    },

    {
      type: "CREATE_EDGE",
      edge: {
        id: id("ai-api-db"),
        source: id("ai-api"),
        target: id("ai-db"),
      },
    },

    {
      type: "STATUS",
      message: "Architecture completed.",
    },

    { type: "COMPLETE" },
  ];
}