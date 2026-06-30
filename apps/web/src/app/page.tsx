"use client";

import { useEffect, useState } from "react";
import { EmptyCanvas } from "@/components/canvas/EmptyCanvas";
import { Sidebar } from "@/components/layout/Sidebar";
import { WorkspaceHeader } from "@/components/layout/WorkspaceHeader";
import type { Project } from "@/types/project";

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchProjects() {
    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch("/api/projects");
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message ?? "Failed to fetch projects.");
      }

      setProjects(data.projects);

      if (!activeProjectId && data.projects.length > 0) {
        setActiveProjectId(data.projects[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  async function createProject() {
    if (!title.trim()) return;

    try {
      setIsCreating(true);
      setError(null);

      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message ?? "Failed to create project.");
      }

      setProjects(prev => [data.project, ...prev]);
      setActiveProjectId(data.project.id);
      setTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsCreating(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  const activeProject = projects.find(project => project.id === activeProjectId);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <main className="flex min-h-screen bg-neutral-950 text-white">
      <Sidebar
        projects={projects}
        activeProjectId={activeProjectId}
        title={title}
        error={error}
        isLoading={isLoading}
        isCreating={isCreating}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        onTitleChange={setTitle}
        onCreateProject={createProject}
        onSelectProject={setActiveProjectId}
      />

      <section className="flex flex-1 flex-col">
        <WorkspaceHeader activeProject={activeProject} />
        <EmptyCanvas projectId={activeProjectId} />
      </section>
    </main>
  );
}