import { createClient } from "@/lib/supabase/server";
import { TodayView } from "@/components/tasks/TodayView";
import type { Task } from "@/types";

export default async function HoyPage() {
  const supabase = await createClient();
  const today = new Date().toISOString().split("T")[0];

  const { data } = await supabase
    .from("tasks")
    .select("*")
    .neq("section", "done")
    .not("due_date", "is", null)
    .lte("due_date", today)
    .order("due_date", { ascending: true });

  return <TodayView initialTasks={(data ?? []) as Task[]} />;
}
