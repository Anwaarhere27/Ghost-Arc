import { z } from "zod";

export const ArchitectureReviewSchema = z.object({
  score: z.number().min(0).max(10),

  strengths: z.array(z.string()),

  missing: z.array(z.string()),

  risks: z.array(z.string()),

  recommendations: z.array(z.string()),
});

export type ArchitectureReview = z.infer<typeof ArchitectureReviewSchema>;