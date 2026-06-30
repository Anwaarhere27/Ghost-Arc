export type NodeType =
  | "service"
  | "database"
  | "cache"
  | "queue"
  | "storage"
  | "external"
  | "client"
  | "worker"
  | "monitoring"
  | "security";

export interface Position {
  x: number;
  y: number;
}

export interface ArchitectureNode {
  id: string;
  type: NodeType;
  label: string;
  description?: string;
  position: Position;
  color?: string;
}

export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface ArchitectureGraph {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}