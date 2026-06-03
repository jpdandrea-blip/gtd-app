"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, GripVertical, Pencil, Trash2 } from "lucide-react";
import { format, isPast, isToday, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import type { Task } from "@/types";
import { PRIORITY_COLORS } from "@/types";
import { PriorityBadge, ProjectBadge } from "@/components/ui/Badge";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const dueDateColor = () => {
    if (!task.due_date) return "text-zinc-500";
    const d = parseISO(task.due_date);
    if (isPast(d) && !isToday(d)) return "text-red-400";
    if (isToday(d)) return "text-amber-400";
    return "text-zinc-400";
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group bg-surface-2 rounded-xl border-l-4 border border-border ${PRIORITY_COLORS[task.priority]} p-3 flex gap-2 items-start`}
    >
      <button
        {...attributes}
        {...listeners}
        className="mt-0.5 text-zinc-600 hover:text-zinc-400 cursor-grab active:cursor-grabbing touch-none"
      >
        <GripVertical size={16} />
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium leading-snug ${task.section === "done" ? "line-through text-zinc-500" : "text-white"}`}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-zinc-500 mt-0.5 line-clamp-2">{task.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-2 items-center">
          <PriorityBadge priority={task.priority} />
          {task.project && <ProjectBadge project={task.project} />}
          {task.due_date && (
            <span className={`text-xs flex items-center gap-1 ${dueDateColor()}`}>
              <Calendar size={11} />
              {format(parseISO(task.due_date), "d MMM", { locale: es })}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-1 text-zinc-500 hover:text-white rounded transition-colors"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1 text-zinc-500 hover:text-red-400 rounded transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
