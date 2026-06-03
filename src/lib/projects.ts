import { createClient } from "@/lib/supabase/client";
import type { Project, Module } from "@/types";

const supabase = () => createClient();

export async function getProjects(module?: Module): Promise<Project[]> {
  let q = supabase().from("projects").select("*").order("position", { ascending: true });
  if (module) q = q.eq("module", module);
  const { data, error } = await q;
  if (error) throw error;
  return data as Project[];
}

export async function createProject(name: string, module: Module): Promise<Project> {
  const client = supabase();
  const { data: { user } } = await client.auth.getUser();
  if (!user) throw new Error("No autenticado");

  const existing = await getProjects(module);
  const position = existing.length;

  const { data, error } = await client
    .from("projects")
    .insert({ name: name.trim(), module, position, user_id: user.id })
    .select()
    .single();
  if (error) throw error;
  return data as Project;
}

export async function deleteProject(id: string): Promise<void> {
  const { error } = await supabase().from("projects").delete().eq("id", id);
  if (error) throw error;
}

export async function renameProject(id: string, name: string): Promise<Project> {
  const { data, error } = await supabase()
    .from("projects")
    .update({ name: name.trim() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Project;
}
