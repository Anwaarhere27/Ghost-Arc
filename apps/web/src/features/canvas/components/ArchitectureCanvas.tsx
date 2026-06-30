"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
  type ReactFlowInstance
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { AiPromptBar } from "@/features/ai/components/AiPromptBar";
import { useAiArchitect } from "@/features/ai/hooks/useAiArchitect";
import { ArchitectureNode, type ArchitectureNodeData } from "./ArchitectureNode";
import { CanvasToolbar } from "./CanvasToolbar";
import { NodeInspector } from "./NodeInspector";
import { NodeLibraryPanel } from "./NodeLibraryPanel";
import { useCanvasActions } from "../hooks/useCanvasActions";
import { useCanvasAutosave } from "../hooks/useCanvasAutosave";
import { useCanvasHistory } from "../hooks/useCanvasHistory";
import { useCanvasLoader } from "../hooks/useCanvasLoader";
import { useArchitectureReview } from "@/features/ai/hooks/useArchitectureReview";

const nodeTypes = {
  architecture: ArchitectureNode
};

const defaultEdgeOptions = {
  type: "smoothstep",
  style: {
    stroke: "#64748b",
    strokeWidth: 2
  }
};

type ArchitectureCanvasProps = {
  projectId: string | null;
};

export function ArchitectureCanvas({ projectId }: ArchitectureCanvasProps) {
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const [nodes, setNodes, onNodesChange] =
    useNodesState<Node<ArchitectureNodeData>>([]);

  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance<Node<ArchitectureNodeData>, Edge> | null>(null);

  const { isLoading } = useCanvasLoader({
    projectId,
    setNodes,
    setEdges,
    setSelectedNodeId
  });

  const { saveStatus } = useCanvasAutosave({
    projectId,
    nodes,
    edges,
    enabled: !isLoading
  });

  const {
    onConnect,
    addNodeFromLibrary,
    updateNodeData,
    deleteNode,
    duplicateNode
  } = useCanvasActions({
    setNodes,
    setEdges,
    setSelectedNodeId
  });

  const { undo, redo } = useCanvasHistory({
    nodes,
    edges,
    setNodes,
    setEdges
  });

  const { review, isReviewing, runReview } = useArchitectureReview();

  const { status, steps, isRunning, runArchitect } = useAiArchitect({
    setNodes,
    setEdges,
    onComplete: (prompt, generatedNodes) => {
      reactFlowInstance?.fitView({
        padding: 0.35,
        duration: 800,
        minZoom: 0.1,
        maxZoom: 1,
      });

      runReview(prompt, generatedNodes);
    },
  });

  const selectedNode = nodes.find(node => node.id === selectedNodeId) ?? null;

  async function exportPng() {
    if (!canvasRef.current) return;

    const dataUrl = await toPng(canvasRef.current, {
      backgroundColor: "#020617",
      pixelRatio: 2
    });

    const link = document.createElement("a");
    link.download = "ghost-arc-diagram.png";
    link.href = dataUrl;
    link.click();
  }

  if (!projectId) {
    return (
      <div className="flex flex-1 items-center justify-center bg-neutral-950 text-neutral-400">
        Select or create a project to open the canvas.
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-64px)] w-full">
      <div ref={canvasRef} className="relative flex-1 bg-neutral-950">
        {isLoading && (
          <div className="absolute left-4 top-4 z-10 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-400">
            Loading canvas...
          </div>
        )}

        {saveStatus !== "idle" && (
          <div className="absolute right-4 top-4 z-10 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-400">
            {saveStatus === "saving" && "Saving..."}
            {saveStatus === "saved" && "Saved"}
            {saveStatus === "error" && "Save failed"}
          </div>
        )}

        <CanvasToolbar
          onUndo={undo}
          onRedo={redo}
          onFitView={() => reactFlowInstance?.fitView({ padding: 0.2 })}
          onExportPng={exportPng}
        />

        <NodeLibraryPanel onAddNode={addNodeFromLibrary} />

        <AiPromptBar
          isRunning={isRunning}
          status={status}
          steps={steps}
          review={review}
          isReviewing={isReviewing}
          onReviewAgain={prompt => runReview(prompt, nodes)}
          onRun={runArchitect}
        />

        <ReactFlow
          fitView
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          onInit={setReactFlowInstance}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNodeId(node.id)}
          onPaneClick={() => setSelectedNodeId(null)}
          deleteKeyCode={["Backspace", "Delete"]}
          multiSelectionKeyCode={["Shift"]}
          minZoom={0.1}
          maxZoom={2}
          fitViewOptions={{
            padding: 0.35,
            minZoom: 0.1,
            maxZoom: 1,
          }}
        >
          <Background color="#334155" gap={24} />
          <MiniMap
            pannable
            zoomable
            nodeStrokeWidth={3}
            style={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: 12
            }}
          />
          <Controls />
        </ReactFlow>
      </div>

      <NodeInspector
        selectedNode={selectedNode}
        onUpdateNode={updateNodeData}
        onDeleteNode={deleteNode}
        onDuplicateNode={duplicateNode}
      />
    </div>
  );
}