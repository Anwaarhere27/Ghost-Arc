import { useEffect, useState } from "react";
import type { Edge, Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "../components/ArchitectureNode";

type UseCanvasLoaderParams = {
  projectId: string | null;
  setNodes: (nodes: Node<ArchitectureNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setSelectedNodeId: (nodeId: string | null) => void;
};

export function useCanvasLoader({
  projectId,
  setNodes,
  setEdges,
  setSelectedNodeId,
}: UseCanvasLoaderParams) {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadCanvas() {
      if (!projectId) {
        setNodes([]);
        setEdges([]);
        setSelectedNodeId(null);
        return;
      }

      try {
        setIsLoading(true);

        const response = await fetch(`/api/projects/${projectId}/canvas`);
        const data = await response.json();

        const canvasJson = data.canvas?.json;

        if (
          data.success &&
          canvasJson &&
          Array.isArray(canvasJson.nodes) &&
          Array.isArray(canvasJson.edges)
        ) {
          setNodes(canvasJson.nodes);
          setEdges(canvasJson.edges);
        } else {
          setNodes([]);
          setEdges([]);
        }

        setSelectedNodeId(null);
      } catch (error) {
        console.error("Failed to load canvas:", error);
        setNodes([]);
        setEdges([]);
        setSelectedNodeId(null);
      } finally {
        setIsLoading(false);
      }
    }

    loadCanvas();
  }, [projectId, setNodes, setEdges, setSelectedNodeId]);

  return { isLoading };
}