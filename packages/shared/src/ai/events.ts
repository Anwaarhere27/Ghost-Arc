import { z } from "zod";

export const AiEventTypeSchema = z.enum([
  "STATUS",
  "CREATE_NODE",
  "UPDATE_NODE",
  "DELETE_NODE",
  "CREATE_EDGE",
  "DELETE_EDGE",
  "MOVE_NODE",
  "LAYOUT",
  "COMPLETE",
  "ERROR",
]);

export type AiEventType = z.infer<typeof AiEventTypeSchema>;

export const AiEventSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("STATUS"),
    message: z.string(),
  }),

  z.object({
    type: z.literal("CREATE_NODE"),
    node: z.object({
      id: z.string(),
      label: z.string(),
      technology: z.string().optional(),
      description: z.string().optional(),
      kind: z.enum([
        "client",
        "api",
        "database",
        "cache",
        "queue",
        "storage",
        "worker",
        "ai",
        "security",
      ]),
      position: z.object({
        x: z.number(),
        y: z.number(),
      }),
      width: z.number().optional(),
      height: z.number().optional(),
    }),
  }),

  z.object({
    type: z.literal("UPDATE_NODE"),
    nodeId: z.string(),
    data: z.object({
      label: z.string().optional(),
      technology: z.string().optional(),
      description: z.string().optional(),
    }),
  }),

  z.object({
    type: z.literal("DELETE_NODE"),
    nodeId: z.string(),
  }),

  z.object({
    type: z.literal("CREATE_EDGE"),
    edge: z.object({
      id: z.string(),
      source: z.string(),
      target: z.string(),
      label: z.string().optional(),
    }),
  }),

  z.object({
    type: z.literal("DELETE_EDGE"),
    edgeId: z.string(),
  }),

  z.object({
    type: z.literal("MOVE_NODE"),
    nodeId: z.string(),
    position: z.object({
      x: z.number(),
      y: z.number(),
    }),
  }),

  z.object({
    type: z.literal("LAYOUT"),
  }),

  z.object({
    type: z.literal("COMPLETE"),
  }),

  z.object({
    type: z.literal("ERROR"),
    message: z.string(),
  }),
]);

export type AiEvent = z.infer<typeof AiEventSchema>;