"use client";

import { useState } from "react";
import type { ArchitectureReview as ArchitectureReviewType } from "@ghost-arc/shared";
import { ArchitectureReview } from "./ArchitectureReview";

export type AiGenerateMode = "replace" | "append";

type AiPromptBarProps = {
  isRunning: boolean;
  status: string | null;
  steps: string[];
  review: ArchitectureReviewType | null;
  isReviewing: boolean;
  onReviewAgain: (prompt: string) => void;
  onRun: (prompt: string, mode: AiGenerateMode) => void;
};

export function AiPromptBar({
  isRunning,
  status,
  steps,
  review,
  isReviewing,
  onReviewAgain,
  onRun,
}: AiPromptBarProps) {
  const [prompt, setPrompt] = useState("");
  const [lastPrompt, setLastPrompt] = useState("");
  const [mode, setMode] = useState<AiGenerateMode>("replace");
  const [isOpen, setIsOpen] = useState(true);

  function handleRun() {
    if (!prompt.trim()) return;

    setLastPrompt(prompt);
    setIsOpen(true);
    onRun(prompt, mode);
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-xl hover:border-blue-500 hover:bg-neutral-800"
      >
        🤖 AI Architect
      </button>
    );
  }

  return (
    <div className="absolute bottom-4 left-1/2 z-20 max-h-[70vh] w-[760px] max-w-[calc(100%-2rem)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-neutral-800 bg-neutral-900/95 p-3 text-white shadow-2xl backdrop-blur">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setMode("replace")}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              mode === "replace"
                ? "bg-blue-600 text-white"
                : "border border-neutral-700 text-neutral-400 hover:bg-neutral-800"
            }`}
          >
            Replace canvas
          </button>

          <button
            onClick={() => setMode("append")}
            className={`rounded-lg px-3 py-1.5 text-xs ${
              mode === "append"
                ? "bg-blue-600 text-white"
                : "border border-neutral-700 text-neutral-400 hover:bg-neutral-800"
            }`}
          >
            Append
          </button>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="rounded-lg border border-neutral-700 px-2 py-1 text-xs text-neutral-400 hover:bg-neutral-800"
        >
          Minimize
        </button>
      </div>

      <div className="flex gap-2">
        <input
          value={prompt}
          onChange={event => setPrompt(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter") handleRun();
          }}
          placeholder="Ask AI to design an architecture..."
          className="min-w-0 flex-1 rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm outline-none placeholder:text-neutral-600 focus:border-blue-500"
        />

        <button
          onClick={handleRun}
          disabled={isRunning || !prompt.trim()}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRunning ? "Building..." : "Generate"}
        </button>
      </div>

      {steps.length > 0 && (
        <div className="mt-3 max-h-28 space-y-1 overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-950 p-3">
          {steps.slice(-5).map((step, index) => (
            <div
              key={`${step}-${index}`}
              className="flex items-start gap-2 text-xs text-neutral-400"
            >
              <span className="text-blue-400">✓</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      )}

      <ArchitectureReview
        review={review}
        isReviewing={isReviewing}
        onReviewAgain={() => onReviewAgain(lastPrompt || prompt)}
      />

      {status && !steps.includes(status) && (
        <p className="mt-2 text-xs text-neutral-400">🤖 {status}</p>
      )}
    </div>
  );
}