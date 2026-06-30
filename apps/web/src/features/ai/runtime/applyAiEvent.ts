import type { AiEvent } from "@ghost-arc/shared";
import type { Edge, Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "@/features/canvas/components/ArchitectureNode";

type ApplyAiEventParams = {
    event: AiEvent;

    appendNode: (node: Node<ArchitectureNodeData>) => void;

    appendEdge: (edge: Edge) => void;

    setNodes: React.Dispatch<
        React.SetStateAction<Node<ArchitectureNodeData>[]>
    >;

    setEdges: React.Dispatch<
        React.SetStateAction<Edge[]>
    >;

    setStatus: (message: string | null) => void;
};

export function applyAiEvent({
  event,
  appendNode,
  appendEdge,
  setNodes,
  setEdges,
  setStatus: updateStatus,
}: ApplyAiEventParams) {
  switch (event.type) {
    case "STATUS": {
      updateStatus(event.message);
      return;
    }

    case "CREATE_NODE": {
      const node: Node<ArchitectureNodeData> = {
        id: event.node.id,
        type: "architecture",
        position: event.node.position,
        width: event.node.width ?? 280,
        height: event.node.height ?? 140,
        data: {
            label: event.node.label,
            technology: event.node.technology,
            description: event.node.description,
            kind: event.node.kind,
        },
    };

    appendNode(node);
      return;
    }

    case "CREATE_EDGE": {
      const edge: Edge = {
        id: event.edge.id,
        source: event.edge.source,
        target: event.edge.target,
        type: "smoothstep",
        style: {
            stroke: "#64748b",
            strokeWidth: 2,
        },
    };

    appendEdge(edge);
      return;
    }

    case "UPDATE_NODE": {
      setNodes(currentNodes =>
        currentNodes.map(node =>
          node.id === event.nodeId
            ? {
                ...node,
                data: {
                  ...node.data,
                  ...event.data,
                },
              }
            : node
        )
      );
      return;
    }

    case "DELETE_NODE": {
      setNodes(currentNodes =>
        currentNodes.filter(node => node.id !== event.nodeId)
      );
      setEdges(currentEdges =>
        currentEdges.filter(
          edge => edge.source !== event.nodeId && edge.target !== event.nodeId
        )
      );
      return;
    }

    case "DELETE_EDGE": {
      setEdges(currentEdges =>
        currentEdges.filter(edge => edge.id !== event.edgeId)
      );
      return;
    }

    case "MOVE_NODE": {
      setNodes(currentNodes =>
        currentNodes.map(node =>
          node.id === event.nodeId
            ? {
                ...node,
                position: event.position,
              }
            : node
        )
      );
      return;
    }

    case "LAYOUT": {
      updateStatus("Layout step received.");
      return;
    }

    case "COMPLETE": {
      updateStatus("Architecture complete.");
      return;
    }

    case "ERROR": {
      updateStatus(event.message);
      return;
    }
  }
}