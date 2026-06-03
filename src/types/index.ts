export type Module = "trabajo" | "personal";
export type Section = "active" | "waiting" | "someday" | "done";
export type Priority = "high" | "medium" | "low";

export interface Project {
  id: string;
  user_id: string;
  name: string;
  module: Module;
  position: number;
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  module: Module;
  section: Section;
  priority: Priority;
  project: string | null;
  due_date: string | null;
  position: number;
  created_at: string;
  updated_at: string;
}

export type TaskInsert = Omit<Task, "id" | "user_id" | "created_at" | "updated_at">;
export type TaskUpdate = Partial<TaskInsert>;

export const SECTION_LABELS: Record<Section, string> = {
  active: "Active",
  waiting: "Waiting On",
  someday: "Someday",
  done: "Done",
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: "Alta",
  medium: "Media",
  low: "Baja",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  high: "border-l-priority-high",
  medium: "border-l-priority-medium",
  low: "border-l-priority-low",
};

export const PRIORITY_DOT: Record<Priority, string> = {
  high: "bg-priority-high",
  medium: "bg-priority-medium",
  low: "bg-priority-low",
};
