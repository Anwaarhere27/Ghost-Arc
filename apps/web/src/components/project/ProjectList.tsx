import type { Project } from "@/types/project";

type ProjectListProps = {
  projects: Project[];
  activeProjectId: string | null;
  isLoading: boolean;
  onSelectProject: (projectId: string) => void;
};

export function ProjectList({
  projects,
  activeProjectId,
  isLoading,
  onSelectProject,
}: ProjectListProps) {
  if (isLoading) {
    return <p className="p-3 text-sm text-neutral-500">Loading projects...</p>;
  }

  if (projects.length === 0) {
    return (
      <p className="p-3 text-sm text-neutral-500">
        No projects yet. Create your first one.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      {projects.map(project => {
        const isActive = project.id === activeProjectId;

        return (
          <button
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            className={`w-full rounded-xl border p-3 text-left transition ${
              isActive
                ? "border-blue-500 bg-blue-500/10"
                : "border-neutral-800 bg-neutral-950 hover:border-neutral-700"
            }`}
          >
            <div className="font-medium">{project.title}</div>
            <div className="mt-1 truncate text-xs text-neutral-500">
              {project.roomId}
            </div>
          </button>
        );
      })}
    </div>
  );
}