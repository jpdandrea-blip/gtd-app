import { createClient } from "@/lib/supabase/server";
import { TaskBoard } from "@/components/tasks/TaskBoard";
import type { Task } from "@/types";

export default async function PersonalPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("tasks")
    .select("*")
    .eq("module", "personal")
    .order("position", { ascending: true });

  return <TaskBoard module="personal" initialTasks={(data ?? []) as Task[]} />;
}
