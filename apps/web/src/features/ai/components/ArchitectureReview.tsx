"use client";

import { useState } from "react";
import type { ArchitectureReview } from "@ghost-arc/shared";

type Props = {
  review: ArchitectureReview | null;
  isReviewing: boolean;
  onReviewAgain: () => void;
};

export function ArchitectureReview({
  review,
  isReviewing,
  onReviewAgain,
}: Props) {
  const [open, setOpen] = useState(false);

  if (!review && !isReviewing) return null;

  return (
    <div className="mt-3 rounded-xl border border-neutral-800 bg-neutral-950">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div className="font-medium">
          ⭐ AI Architecture Review
        </div>

        <div className="text-sm text-neutral-400">
          {open ? "▲" : "▼"}
        </div>
      </button>

      {open && (
        <div className="max-h-[42vh] space-y-5 overflow-y-auto border-t border-neutral-800 p-4">
          {isReviewing && (
            <div className="text-sm text-neutral-400">
              Reviewing architecture...
            </div>
          )}

          {review && (
            <>
              <div>
                <div className="text-xs uppercase text-neutral-500">
                  Overall Score
                </div>

                <div className="mt-1 text-3xl font-bold text-green-400">
                  {review.score}/10
                </div>
              </div>

              <Section
                title="✅ Strengths"
                items={review.strengths}
              />

              <Section
                title="⚠ Missing"
                items={review.missing}
              />

              <Section
                title="⚠ Risks"
                items={review.risks}
              />

              <Section
                title="💡 Recommendations"
                items={review.recommendations}
              />

              <button
                onClick={onReviewAgain}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm hover:bg-blue-500"
              >
                Review Again
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <div className="mb-2 font-medium">
        {title}
      </div>

      <ul className="space-y-1 text-sm text-neutral-300">
        {items.map(item => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}