import { createClient } from "@/lib/supabase/server";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import type { Task } from "@/types";

export default async function TrabajoPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("tasks")
    .select("*")
    .eq("module", "trabajo")
    .order("position", { ascending: true });

  return <TaskBoard module="trabajo" initialTasks={(data ?? []) as Task[]} />;
}
