import { createClient } from "@/lib/supabase/server";
import { ProjectManager } from "@/components/projects/ProjectManager";
import type { Project } from "@/types";

export default async function ConfiguracionPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("position", { ascending: true });

  const allProjects = (data ?? []) as Project[];
  const trabajoProjects = allProjects.filter((p) => p.module === "trabajo");
  const personalProjects = allProjects.filter((p) => p.module === "personal");

  return (
    <div>
      <h1 className="text-lg font-semibold text-white mb-6">Configuración</h1>

      <div className="space-y-8">
        <ProjectManager
          module="trabajo"
          initialProjects={trabajoProjects}
          label="Proyectos — Trabajo"
        />
        <div className="border-t border-border" />
        <ProjectManager
          module="personal"
          initialProjects={personalProjects}
          label="Proyectos — Personal"
        />
      </div>
    </div>
  );
}
