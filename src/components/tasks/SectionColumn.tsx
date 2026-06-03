"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Task, Section } from "@/types";
import { SECTION_LABELS } from "@/types";
import { TaskCard } from "./TaskCard";

interface SectionColumnProps {
  section: Section;
  tasks: Task[];
  onAdd: (section: Section) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function SectionColumn({ section, tasks, onAdd, onEdit, onDelete }: SectionColumnProps) {
  const [collapsed, setCollapsed] = useState(section === "done" && tasks.length > 3);
  const { setNodeRef, isOver } = useDroppable({ id: section });

  return (
    <div className="mb-4">
      <div
        className="flex items-center justify-between mb-2 cursor-pointer select-none"
        onClick={() => setCollapsed((c) => !c)}
      >
        <div className="flex items-center gap-2">
          {collapsed ? <ChevronRight size={14} className="text-zinc-500" /> : <ChevronDown size={14} className="text-zinc-500" />}
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            {SECTION_LABELS[section]}
          </span>
          <span className="text-xs text-zinc-600 bg-surface-2 px-1.5 py-0.5 rounded-full">{tasks.length}</span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(section); }}
          className="p-1 text-zinc-600 hover:text-white rounded-lg hover:bg-surface-2 transition-colors"
        >
          <Plus size={14} />
        </button>
      </div>

      {!collapsed && (
        <div
          ref={setNodeRef}
          className={`min-h-[40px] rounded-xl transition-colors ${isOver ? "bg-surface-2/60 ring-1 ring-border" : ""} space-y-2 p-1`}
        >
          <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
            ))}
          </SortableContext>
          {tasks.length === 0 && (
            <p className="text-xs text-zinc-700 text-center py-3">Sin tareas</p>
          )}
        </div>
      )}
    </div>
  );
}
