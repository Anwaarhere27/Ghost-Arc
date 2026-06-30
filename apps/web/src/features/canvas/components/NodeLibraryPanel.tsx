"use client";

import { useMemo, useState } from "react";
import type { NodeLibraryItem } from "../types/node-library";
import { NODE_LIBRARY } from "../utils/node-library";

type NodeLibraryPanelProps = {
  onAddNode: (item: NodeLibraryItem) => void;
};

export function NodeLibraryPanel({ onAddNode }: NodeLibraryPanelProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const value = query.toLowerCase().trim();

    if (!value) return NODE_LIBRARY;

    return NODE_LIBRARY.filter(item =>
      [item.label, item.technology, item.description, item.category, item.kind]
        .join(" ")
        .toLowerCase()
        .includes(value)
    );
  }, [query]);

  const groupedItems = useMemo(() => {
    return filteredItems.reduce<Record<string, NodeLibraryItem[]>>(
      (groups, item) => {
        groups[item.category] ??= [];
        groups[item.category].push(item);
        return groups;
      },
      {}
    );
  }, [filteredItems]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="absolute left-4 top-4 z-20 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-xl hover:border-blue-500 hover:bg-neutral-800"
      >
        + Add Node
      </button>
    );
  }

  return (
    <div className="absolute left-4 top-4 z-20 w-80 rounded-2xl border border-neutral-800 bg-neutral-900/95 p-4 text-white shadow-2xl backdrop-blur">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">Add Architecture Node</h3>
          <p className="text-xs text-neutral-500">Search reusable components</p>
        </div>

        <button
          onClick={() => setIsOpen(false)}
          className="rounded-lg border border-neutral-700 px-2 py-1 text-xs text-neutral-400 hover:bg-neutral-800"
        >
          Minimize
        </button>
      </div>

      <input
        value={query}
        onChange={event => setQuery(event.target.value)}
        placeholder="Search: postgres, ai, kafka..."
        className="mb-4 w-full rounded-xl border border-neutral-700 bg-neutral-950 px-3 py-2 text-sm outline-none placeholder:text-neutral-600 focus:border-blue-500"
      />

      <div className="max-h-[420px] space-y-4 overflow-y-auto pr-1">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category}>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {category}
            </div>

            <div className="space-y-2">
              {items.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    onAddNode(item);
                    setIsOpen(false);
                  }}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 p-3 text-left transition hover:border-blue-500 hover:bg-blue-500/10"
                >
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="mt-1 text-xs text-neutral-400">
                    {item.technology}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <p className="text-sm text-neutral-500">No matching components.</p>
        )}
      </div>
    </div>
  );
}