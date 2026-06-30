import { ArchitectureCanvas } from "@/features/canvas/components";

type EmptyCanvasProps = {
  projectId: string | null;
};

export function EmptyCanvas({ projectId }: EmptyCanvasProps) {
  return <ArchitectureCanvas projectId={projectId} />;
}