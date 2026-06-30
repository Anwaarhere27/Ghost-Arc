import { useCallback } from "react";
import {
  addEdge,
  type Connection,
  type Edge,
  type Node,
} from "@xyflow/react";

import type {
  ArchitectureNodeData,
} from "../components/ArchitectureNode";
import type { NodeLibraryItem } from "../types/node-library";

type UseCanvasActionsParams = {
  setNodes: React.Dispatch<React.SetStateAction<Node<ArchitectureNodeData>[]>>;
  setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
  setSelectedNodeId: React.Dispatch<React.SetStateAction<string | null>>;
};

export function useCanvasActions({
  setNodes,
  setEdges,
  setSelectedNodeId,
}: UseCanvasActionsParams) {
  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges(currentEdges =>
        addEdge(
          {
            ...connection,
            id: `${connection.source}-${connection.target}-${Date.now()}`,
            type: "smoothstep",
            style: {
              stroke: "#64748b",
              strokeWidth: 2,
            },
          },
          currentEdges
        )
      );
    },
    [setEdges]
  );

  function addNodeFromLibrary(item: NodeLibraryItem) {
    const id = `${item.id}-${Date.now()}`;

    setNodes(currentNodes => [
      ...currentNodes,
      {
        id,
        type: "architecture",
        position: {
          x: 160 + currentNodes.length * 30,
          y: 160 + currentNodes.length * 30,
        },
        data: {
          label: item.label,
          technology: item.technology,
          description: item.description,
          kind: item.kind,
        },
      },
    ]);

    setSelectedNodeId(id);
  }

  function updateNodeData(
    nodeId: string,
    data: Partial<ArchitectureNodeData>
  ) {
    setNodes(currentNodes =>
      currentNodes.map(node =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                ...data,
              },
            }
          : node
      )
    );
  }

  function deleteNode(nodeId: string) {
    setNodes(currentNodes => currentNodes.filter(node => node.id !== nodeId));

    setEdges(currentEdges =>
      currentEdges.filter(
        edge => edge.source !== nodeId && edge.target !== nodeId
      )
    );

    setSelectedNodeId(null);
  }

  function duplicateNode(node: Node<ArchitectureNodeData>) {
    const id = `${node.id}-copy-${Date.now()}`;

    setNodes(currentNodes => [
      ...currentNodes,
      {
        ...node,
        id,
        selected: false,
        position: {
          x: node.position.x + 40,
          y: node.position.y + 40,
        },
        data: {
          ...node.data,
          label: `${node.data.label} Copy`,
        },
      },
    ]);

    setSelectedNodeId(id);
  }

  return {
    onConnect,
    addNodeFromLibrary,
    updateNodeData,
    deleteNode,
    duplicateNode,
  };
}