"use client";

import { useState } from "react";
import type {
  ArchitectureReview,
} from "@ghost-arc/shared";

export function useArchitectureReview() {
  const [review, setReview] =
    useState<ArchitectureReview | null>(null);

  const [isReviewing, setIsReviewing] =
    useState(false);

  async function runReview(
    prompt: string,
    nodes: unknown[]
  ) {
    try {
      setIsReviewing(true);

      const response = await fetch(
        "/api/ai/review",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            prompt,
            nodes,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      setReview(await response.json());
    } finally {
      setIsReviewing(false);
    }
  }

  return {
    review,
    isReviewing,
    runReview,
  };
}