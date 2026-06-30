import { CreateProject } from "@/components/project/CreateProject";
import { ProjectList } from "@/components/project/ProjectList";
import type { Project } from "@/types/project";

type SidebarProps = {
  projects: Project[];
  activeProjectId: string | null;
  title: string;
  error: string | null;
  isLoading: boolean;
  isCreating: boolean;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onTitleChange: (value: string) => void;
  onCreateProject: () => void;
  onSelectProject: (projectId: string) => void;
};

export function Sidebar({
  projects,
  activeProjectId,
  title,
  error,
  isLoading,
  isCreating,
  isSidebarOpen,
  onToggleSidebar,
  onTitleChange,
  onCreateProject,
  onSelectProject,
}: SidebarProps) {
  if (!isSidebarOpen) {
    return (
      <aside className="flex w-16 flex-col items-center border-r border-neutral-800 bg-neutral-900 py-4 text-white">
        <button
          onClick={onToggleSidebar}
          className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-700 hover:bg-neutral-800"
          title="Expand sidebar"
        >
          ☰
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-lg font-bold">
          G
        </div>
      </aside>
    );
  }

  return (
    <aside className="flex w-80 flex-col border-r border-neutral-800 bg-neutral-900">
      <div className="flex items-start justify-between border-b border-neutral-800 p-5">
        <div>
          <h1 className="text-xl font-bold">Ghost Arc</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Agentic architecture planning
          </p>
        </div>

        <button
          onClick={onToggleSidebar}
          className="rounded-lg border border-neutral-700 px-2 py-1 text-xs text-neutral-400 hover:bg-neutral-800"
          title="Collapse sidebar"
        >
          Hide
        </button>
      </div>

      <CreateProject
        title={title}
        isCreating={isCreating}
        onTitleChange={onTitleChange}
        onCreate={onCreateProject}
      />

      {error && <p className="px-4 pt-3 text-sm text-red-400">{error}</p>}

      <div className="flex-1 overflow-y-auto p-3">
        <ProjectList
          projects={projects}
          activeProjectId={activeProjectId}
          isLoading={isLoading}
          onSelectProject={onSelectProject}
        />
      </div>
    </aside>
  );
}