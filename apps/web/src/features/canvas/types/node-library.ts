import type { ArchitectureNodeKind } from "../components/ArchitectureNode";

export type NodeCategory =
  | "Frontend"
  | "API"
  | "AI"
  | "Database"
  | "Vector DB"
  | "Storage"
  | "Messaging"
  | "Worker"
  | "Cloud"
  | "Security"
  | "Monitoring"
  | "External"
  | "Generic";

export type NodeLibraryItem = {
  id: string;
  label: string;
  technology: string;
  description: string;
  kind: ArchitectureNodeKind;
  category: NodeCategory;
};