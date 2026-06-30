import { useCallback, useEffect, useRef } from "react";
import type { Edge, Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "../components/ArchitectureNode";

type CanvasSnapshot = {
  nodes: Node<ArchitectureNodeData>[];
  edges: Edge[];
};

type UseCanvasHistoryParams = {
  nodes: Node<ArchitectureNodeData>[];
  edges: Edge[];
  setNodes: React.Dispatch<React.SetStateAction<Node<ArchitectureNodeData>[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
};

export function useCanvasHistory({
  nodes,
  edges,
  setNodes,
  setEdges,
}: UseCanvasHistoryParams) {
  const undoStackRef = useRef<CanvasSnapshot[]>([]);
  const redoStackRef = useRef<CanvasSnapshot[]>([]);
  const lastSnapshotRef = useRef<string>("");
  const isRestoringRef = useRef(false);

  const currentSnapshot = useCallback(
    () => ({
      nodes,
      edges,
    }),
    [nodes, edges]
  );

  const serialize = (snapshot: CanvasSnapshot) => JSON.stringify(snapshot);

  const captureSnapshot = useCallback(() => {
    if (isRestoringRef.current) return;

    const snapshot = currentSnapshot();
    const serialized = serialize(snapshot);

    if (serialized === lastSnapshotRef.current) return;

    undoStackRef.current.push(snapshot);
    lastSnapshotRef.current = serialized;
  }, [currentSnapshot]);

  const undo = useCallback(() => {
    if (undoStackRef.current.length < 2) return;

    isRestoringRef.current = true;

    const current = undoStackRef.current.pop();
    const previous = undoStackRef.current[undoStackRef.current.length - 1];

    if (current) {
      redoStackRef.current.push(current);
    }

    setNodes(previous.nodes);
    setEdges(previous.edges);
    lastSnapshotRef.current = serialize(previous);

    window.setTimeout(() => {
      isRestoringRef.current = false;
    }, 0);
  }, [setNodes, setEdges]);

  const redo = useCallback(() => {
    const next = redoStackRef.current.pop();
    if (!next) return;

    isRestoringRef.current = true;

    undoStackRef.current.push(next);
    setNodes(next.nodes);
    setEdges(next.edges);
    lastSnapshotRef.current = serialize(next);

    window.setTimeout(() => {
      isRestoringRef.current = false;
    }, 0);
  }, [setNodes, setEdges]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      captureSnapshot();
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [nodes, edges, captureSnapshot]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isInput =
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement;

      if (isInput) return;

      if (event.ctrlKey && event.key.toLowerCase() === "z" && !event.shiftKey) {
        event.preventDefault();
        undo();
      }

      if (
        (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "z") ||
        (event.ctrlKey && event.key.toLowerCase() === "y")
      ) {
        event.preventDefault();
        redo();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  return {
    undo,
    redo,
  };
}