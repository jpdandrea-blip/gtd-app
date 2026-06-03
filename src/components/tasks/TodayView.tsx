"use client";

import { useState } from "react";
import { format, parseISO, isToday, isPast } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarDays } from "lucide-react";
import type { Task } from "@/types";
import { updateTask } from "@/lib/tasks";
import { PriorityBadge, ProjectBadge } from "@/components/ui/Badge";

interface TodayViewProps {
  initialTasks: Task[];
}

export function TodayView({ initialTasks }: TodayViewProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const markDone = async (id: string) => {
    await updateTask(id, { section: "done" });
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const overdue = tasks.filter((t) => t.due_date && isPast(parseISO(t.due_date)) && !isToday(parseISO(t.due_date)));
  const dueToday = tasks.filter((t) => t.due_date && isToday(parseISO(t.due_date)));

  const TaskItem = ({ task }: { task: Task }) => (
    <div
      className="bg-surface-2 rounded-xl border border-border p-3 flex items-start gap-3 cursor-pointer hover:border-zinc-500 transition-colors"
      onClick={() => markDone(task.id)}
    >
      <div className="mt-0.5 w-4 h-4 rounded-full border-2 border-zinc-600 hover:border-white transition-colors flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white">{task.title}</p>
        {task.description && (
          <p className="text-xs text-zinc-500 mt-0.5 line-clamp-1">{task.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-1.5 items-center">
          <span className="text-xs text-zinc-500 capitalize">{task.module}</span>
          <PriorityBadge priority={task.priority} />
          {task.project && <ProjectBadge project={task.project} />}
        </div>
      </div>
      {task.due_date && (
        <span className={`text-xs flex-shrink-0 ${isPast(parseISO(task.due_date)) && !isToday(parseISO(task.due_date)) ? "text-red-400" : "text-amber-400"}`}>
          {format(parseISO(task.due_date), "d MMM", { locale: es })}
        </span>
      )}
    </div>
  );

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <CalendarDays size={18} className="text-zinc-400" />
        <h1 className="text-lg font-semibold text-white">
          {format(new Date(), "EEEE d 'de' MMMM", { locale: es })}
        </h1>
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-16">
          <p className="text-zinc-600 text-sm">Sin tareas para hoy</p>
          <p className="text-zinc-700 text-xs mt-1">Buen trabajo</p>
        </div>
      )}

      {overdue.length > 0 && (
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-red-400 mb-2">Vencidas</p>
          <div className="space-y-2">
            {overdue.map((t) => <TaskItem key={t.id} task={t} />)}
          </div>
        </div>
      )}

      {dueToday.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">Hoy</p>
          <div className="space-y-2">
            {dueToday.map((t) => <TaskItem key={t.id} task={t} />)}
          </div>
        </div>
      )}

      {tasks.length > 0 && (
        <p className="text-xs text-zinc-700 text-center mt-6">Tocá una tarea para marcarla como lista</p>
      )}
    </div>
  );
}
