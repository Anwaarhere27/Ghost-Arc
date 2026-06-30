import { z } from "zod";

export const PositionSchema = z.object({
  x: z.number(),
  y: z.number(),
});

export const NodeSchema = z.object({
  id: z.string(),
  type: z.enum([
    "service",
    "database",
    "cache",
    "queue",
    "storage",
    "external",
    "client",
    "worker",
    "monitoring",
    "security",
  ]),
  label: z.string(),
  description: z.string().optional(),
  position: PositionSchema,
  color: z.string().optional(),
});

export const EdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  label: z.string().optional(),
});

export const GraphSchema = z.object({
  nodes: z.array(NodeSchema),
  edges: z.array(EdgeSchema),
});