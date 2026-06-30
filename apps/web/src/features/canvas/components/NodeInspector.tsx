"use client";

import type { Node } from "@xyflow/react";
import type { ArchitectureNodeData } from "./ArchitectureNode";

type NodeInspectorProps = {
  selectedNode: Node<ArchitectureNodeData> | null;
  onUpdateNode: (nodeId: string, data: Partial<ArchitectureNodeData>) => void;
  onDeleteNode: (nodeId: string) => void;
  onDuplicateNode: (node: Node<ArchitectureNodeData>) => void;
};

export function NodeInspector({
  selectedNode,
  onUpdateNode,
  onDeleteNode,
  onDuplicateNode,
}: NodeInspectorProps) {
  if (!selectedNode) {
    return (
      <aside className="w-80 border-l border-neutral-800 bg-neutral-900 p-5 text-white">
        <h3 className="font-semibold">Node Inspector</h3>
        <p className="mt-2 text-sm text-neutral-500">
          Select a node to edit its properties.
        </p>
      </aside>
    );
  }

  return (
    <aside className="w-80 border-l border-neutral-800 bg-neutral-900 p-5 text-white">
      <h3 className="font-semibold">Node Inspector</h3>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-xs font-medium uppercase text-neutral-500">
            Name
          </label>
          <input
            value={selectedNode.data.label}
            onChange={event =>
              onUpdateNode(selectedNode.id, { label: event.target.value })
            }
            className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-medium uppercase text-neutral-500">
            Technology
          </label>
          <input
            value={selectedNode.data.technology ?? ""}
            onChange={event =>
              onUpdateNode(selectedNode.id, { technology: event.target.value })
            }
            className="mt-2 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-medium uppercase text-neutral-500">
            Description
          </label>
          <textarea
            value={selectedNode.data.description ?? ""}
            onChange={event =>
              onUpdateNode(selectedNode.id, { description: event.target.value })
            }
            rows={5}
            className="mt-2 w-full resize-none rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="text-xs font-medium uppercase text-neutral-500">
            Type
          </label>
          <div className="mt-2 rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-400">
            {selectedNode.data.kind}
          </div>
        </div>

        <button
          onClick={() => onDuplicateNode(selectedNode)}
          className="w-full rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800"
        >
          Duplicate Node
        </button>

        <button
          onClick={() => onDeleteNode(selectedNode.id)}
          className="w-full rounded-lg border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-300 hover:bg-red-950"
        >
          Delete Node
        </button>
      </div>
    </aside>
  );
}