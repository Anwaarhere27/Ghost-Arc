import {
  Brain,
  Cloud,
  Database,
  Globe,
  HardDrive,
  MonitorSmartphone,
  Server,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  Handle,
  NodeResizer,
  Position,
  type NodeProps,
} from "@xyflow/react";

export type ArchitectureNodeKind =
  | "client"
  | "api"
  | "database"
  | "cache"
  | "queue"
  | "storage"
  | "worker"
  | "ai"
  | "security";

export type ArchitectureNodeData = {
  label: string;
  technology?: string;
  description?: string;
  kind: ArchitectureNodeKind;
};

const nodeStyles: Record<
  ArchitectureNodeKind,
  {
    icon: LucideIcon;
    accent: string;
    iconBg: string;
    label: string;
  }
> = {
  client: {
    icon: MonitorSmartphone,
    accent: "border-blue-500",
    iconBg: "bg-blue-500/15 text-blue-300",
    label: "Client",
  },
  api: {
    icon: Globe,
    accent: "border-cyan-500",
    iconBg: "bg-cyan-500/15 text-cyan-300",
    label: "API",
  },
  database: {
    icon: Database,
    accent: "border-emerald-500",
    iconBg: "bg-emerald-500/15 text-emerald-300",
    label: "Database",
  },
  cache: {
    icon: Zap,
    accent: "border-yellow-500",
    iconBg: "bg-yellow-500/15 text-yellow-300",
    label: "Cache",
  },
  queue: {
    icon: Server,
    accent: "border-orange-500",
    iconBg: "bg-orange-500/15 text-orange-300",
    label: "Queue",
  },
  storage: {
    icon: Cloud,
    accent: "border-sky-500",
    iconBg: "bg-sky-500/15 text-sky-300",
    label: "Storage",
  },
  worker: {
    icon: HardDrive,
    accent: "border-purple-500",
    iconBg: "bg-purple-500/15 text-purple-300",
    label: "Worker",
  },
  ai: {
    icon: Brain,
    accent: "border-pink-500",
    iconBg: "bg-pink-500/15 text-pink-300",
    label: "AI",
  },
  security: {
    icon: ShieldCheck,
    accent: "border-red-500",
    iconBg: "bg-red-500/15 text-red-300",
    label: "Security",
  },
};

export function ArchitectureNode({ data, selected }: NodeProps) {
  const nodeData = data as ArchitectureNodeData;
  const style = nodeStyles[nodeData.kind];
  const Icon = style.icon;

  return (
    <div className="relative h-full w-full">
      <NodeResizer
        isVisible={selected}
        minWidth={280}
        minHeight={140}
        handleClassName="!h-3 !w-3 !border !border-blue-400 !bg-neutral-950"
        lineClassName="!border-blue-400"
      />

      <div
        className={`h-full min-h-36 min-w-72 rounded-2xl border-l-4 ${style.accent} border-y border-r border-neutral-700 bg-neutral-900/95 px-4 py-4 text-white shadow-2xl backdrop-blur transition ${
          selected ? "ring-2 ring-blue-500" : "hover:border-neutral-500"
        }`}
      >
        <Handle
          type="target"
          position={Position.Left}
          className="h-3 w-3 border-neutral-950 bg-neutral-400"
        />

        <div className="flex h-full items-start gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
          >
            <Icon size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="truncate text-base font-semibold">
              {nodeData.label}
            </div>

            {nodeData.technology && (
              <div className="mt-1 truncate text-sm text-neutral-400">
                {nodeData.technology}
              </div>
            )}

            {nodeData.description && (
              <div className="mt-2 line-clamp-4 text-xs leading-relaxed text-neutral-500">
                {nodeData.description}
              </div>
            )}

            <div className="mt-3 inline-flex rounded-full border border-neutral-700 bg-neutral-950/70 px-2 py-0.5 text-[10px] uppercase tracking-wide text-neutral-400">
              {style.label}
            </div>
          </div>
        </div>

        <Handle
          type="source"
          position={Position.Right}
          className="h-3 w-3 border-neutral-950 bg-neutral-400"
        />
      </div>
    </div>
  );
}