import type { Project } from "@/types/project";

type WorkspaceHeaderProps = {
  activeProject: Project | undefined;
};

export function WorkspaceHeader({ activeProject }: WorkspaceHeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-neutral-800 px-6">
      <div>
        <h2 className="font-semibold">
          {activeProject ? activeProject.title : "No active project"}
        </h2>
        <p className="text-sm text-neutral-500">
          {activeProject
            ? activeProject.description ?? "Architecture workspace"
            : "Create or select a project"}
        </p>
      </div>

      {activeProject && (
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
          }}
          className="rounded-lg border border-neutral-700 px-3 py-2 text-sm hover:bg-neutral-800"
        >
          Share
        </button>
      )}
    </header>
  );
}