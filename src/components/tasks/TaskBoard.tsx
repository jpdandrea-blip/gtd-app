"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";
import type { Task, Module, Section, TaskInsert } from "@/types";
import { createTask, updateTask, deleteTask, moveTask } from "@/lib/tasks";
import { SectionColumn } from "./SectionColumn";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";
import { Modal } from "@/components/ui/Modal";

const SECTIONS: Section[] = ["active", "waiting", "someday", "done"];

interface TaskBoardProps {
  module: Module;
  initialTasks: Task[];
}

export function TaskBoard({ module, initialTasks }: TaskBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultSection, setDefaultSection] = useState<Section>("active");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } })
  );

  const tasksBySection = useCallback(
    (section: Section) => tasks.filter((t) => t.section === section).sort((a, b) => a.position - b.position),
    [tasks]
  );

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTask(tasks.find((t) => t.id === active.id) ?? null);
  };

  const handleDragEnd = async ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;

    const draggedTask = tasks.find((t) => t.id === active.id);
    if (!draggedTask) return;

    // Determine target section: over can be a section droppable or another task card
    const overSection = SECTIONS.includes(over.id as Section)
      ? (over.id as Section)
      : tasks.find((t) => t.id === over.id)?.section;

    if (!overSection) return;

    const sectionTasks = tasksBySection(overSection);

    if (draggedTask.section === overSection) {
      // Reorder within section
      const oldIndex = sectionTasks.findIndex((t) => t.id === active.id);
      const newIndex = sectionTasks.findIndex((t) => t.id === over.id);
      if (oldIndex === newIndex) return;

      const reordered = arrayMove(sectionTasks, oldIndex, newIndex);
      const updatedTasks = tasks.map((t) => {
        const idx = reordered.findIndex((r) => r.id === t.id);
        if (idx !== -1) return { ...t, position: idx };
        return t;
      });
      setTasks(updatedTasks);
      await Promise.all(reordered.map((t, i) => updateTask(t.id, { position: i })));
    } else {
      // Move to different section
      const newPosition = sectionTasks.length;
      setTasks((prev) =>
        prev.map((t) =>
          t.id === draggedTask.id ? { ...t, section: overSection, position: newPosition } : t
        )
      );
      await moveTask(draggedTask.id, overSection, newPosition);
    }
  };

  const handleAdd = (section: Section) => {
    setEditingTask(null);
    setDefaultSection(section);
    setModalOpen(true);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    await deleteTask(id);
  };

  const handleSubmit = async (data: TaskInsert) => {
    if (editingTask) {
      const updated = await updateTask(editingTask.id, data);
      setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? updated : t)));
    } else {
      const position = tasksBySection(data.section).length;
      const created = await createTask({ ...data, position });
      setTasks((prev) => [...prev, created]);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold text-white capitalize">{module}</h1>
        <button
          onClick={() => handleAdd("active")}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-200 transition-colors"
        >
          <Plus size={15} />
          Nueva tarea
        </button>
      </div>

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        {SECTIONS.map((section) => (
          <SectionColumn
            key={section}
            section={section}
            tasks={tasksBySection(section)}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}

        <DragOverlay>
          {activeTask && (
            <div className="rotate-1 scale-105 shadow-2xl">
              <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      <Modal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        title={editingTask ? "Editar tarea" : "Nueva tarea"}
      >
        <TaskForm
          module={module}
          defaultSection={defaultSection}
          initial={editingTask ?? undefined}
          onSubmit={handleSubmit}
          onCancel={() => { setModalOpen(false); setEditingTask(null); }}
        />
      </Modal>
    </>
  );
}
