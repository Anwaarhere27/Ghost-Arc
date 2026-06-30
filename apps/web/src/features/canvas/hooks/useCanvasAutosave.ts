import { useEffect, useRef, useState } from "react";
import type { Edge, Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "../components/ArchitectureNode";

type SaveStatus = "idle" | "saving" | "saved" | "error";

type UseCanvasAutosaveParams = {
  projectId: string | null;
  nodes: Node<ArchitectureNodeData>[];
  edges: Edge[];
  enabled: boolean;
};

export function useCanvasAutosave({
  projectId,
  nodes,
  edges,
  enabled,
}: UseCanvasAutosaveParams) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    if (!enabled || !projectId) return;

    if (!hasLoadedRef.current) {
      hasLoadedRef.current = true;
      return;
    }

    const timeoutId = window.setTimeout(async () => {
      try {
        setSaveStatus("saving");

        const response = await fetch(`/api/projects/${projectId}/canvas`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            json: {
              nodes,
              edges,
            },
          }),
        });

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.message ?? "Failed to save canvas.");
        }

        setSaveStatus("saved");
      } catch (error) {
        console.error("Autosave failed:", error);
        setSaveStatus("error");
      }
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [projectId, nodes, edges, enabled]);

  useEffect(() => {
    hasLoadedRef.current = false;
    setSaveStatus("idle");
  }, [projectId]);

  return {
    saveStatus,
  };
}