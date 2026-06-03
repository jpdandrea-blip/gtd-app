import { createClient } from "@/lib/supabase/client";
import type { Task, TaskInsert, TaskUpdate, Module, Section } from "@/types";

const supabase = () => createClient();

export async function getTasks(module: Module): Promise<Task[]> {
  const { data, error } = await supabase()
    .from("tasks")
    .select("*")
    .eq("module", module)
    .order("position", { ascending: true });
  if (error) throw error;
  return data as Task[];
}

export async function getTodayTasks(): Promise<Task[]> {
  const today = new Date().toISOString().split("T")[0];
  const { data, error } = await supabase()
    .from("tasks")
    .select("*")
    .neq("section", "done")
    .lte("due_date", today)
    .not("due_date", "is", null)
    .order("due_date", { ascending: true });
  if (error) throw error;
  return data as Task[];
}

export async function createTask(task: TaskInsert): Promise<Task> {
  const client = supabase();
  const { data: { user } } = await client.auth.getUser();
  if (!user) throw new Error("No autenticado");

  const { data, error } = await client
    .from("tasks")
    .insert({ ...task, user_id: user.id })
    .select()
    .single();
  if (error) throw error;
  return data as Task;
}

export async function updateTask(id: string, updates: TaskUpdate): Promise<Task> {
  const { data, error } = await supabase()
    .from("tasks")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as Task;
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase().from("tasks").delete().eq("id", id);
  if (error) throw error;
}

export async function moveTask(id: string, section: Section, position: number): Promise<Task> {
  return updateTask(id, { section, position });
}
