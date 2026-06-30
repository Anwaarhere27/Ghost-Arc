import { useRef, useState } from "react";
import type { AiEvent } from "@ghost-arc/shared";
import type { Edge, Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "@/features/canvas/components/ArchitectureNode";
import { applyAiEvent } from "../runtime/applyAiEvent";
import type { AiGenerateMode } from "../components/AiPromptBar";

type UseAiArchitectParams = {
  setNodes: React.Dispatch<React.SetStateAction<Node<ArchitectureNodeData>[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
  onComplete?: (prompt: string, nodes: Node<ArchitectureNodeData>[]) => void;
};

export function useAiArchitect({
  setNodes,
  setEdges,
  onComplete,
}: UseAiArchitectParams) {
  const [status, setStatus] = useState<string | null>(null);
  const [steps, setSteps] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const nodesRef = useRef<Node<ArchitectureNodeData>[]>([]);
  const edgesRef = useRef<Edge[]>([]);

  function updateStatus(message: string | null) {
    setStatus(message);
    if (message) setSteps(prev => [...prev, message]);
  }

  function appendNode(node: Node<ArchitectureNodeData>) {
    nodesRef.current = [...nodesRef.current, node];
    setNodes(current => [...current, node]);
  }

  function appendEdge(edge: Edge) {
    edgesRef.current = [...edgesRef.current, edge];
    setEdges(current => [...current, edge]);
  }

  async function runArchitect(prompt: string, mode: AiGenerateMode) {
    if (!prompt.trim() || isRunning) return;

    try {
      setIsRunning(true);
      setSteps(["Starting AI architect..."]);
      setStatus("Starting AI architect...");

      if (mode === "replace") {
        nodesRef.current = [];
        edgesRef.current = [];
        setNodes([]);
        setEdges([]);
      }

      const response = await fetch("/api/ai/architect/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!response.body) throw new Error("No stream returned.");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const chunks = buffer.split("\n\n");
        buffer = chunks.pop() ?? "";

        for (const chunk of chunks) {
          const line = chunk.trim();
          if (!line.startsWith("data:")) continue;

          const data = line.replace("data:", "").trim();

          if (data === "[DONE]") {
            updateStatus("Architecture complete.");

            window.setTimeout(() => {
              onComplete?.(prompt, nodesRef.current);
            }, 300);

            continue;
          }

          const event = JSON.parse(data) as AiEvent;

          applyAiEvent({
            event,
            appendNode,
            appendEdge,
            setNodes,
            setEdges,
            setStatus: updateStatus,
          });
        }
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "AI architect failed.";

      console.error("AI architect failed:", error);
      updateStatus(message);
    } finally {
      setIsRunning(false);
    }
  }

  return {
    status,
    steps,
    isRunning,
    runArchitect,
  };
}