"use client";

import { useState, useEffect } from "react";
import type { Task, TaskInsert, Module, Priority, Section } from "@/types";
import { PRIORITY_LABELS, SECTION_LABELS } from "@/types";
import { getProjects } from "@/lib/projects";

interface TaskFormProps {
  module: Module;
  defaultSection?: Section;
  initial?: Task;
  onSubmit: (data: TaskInsert) => Promise<void>;
  onCancel: () => void;
}

const SECTIONS: Section[] = ["active", "waiting", "someday", "done"];
const PRIORITIES: Priority[] = ["high", "medium", "low"];

export function TaskForm({ module, defaultSection = "active", initial, onSubmit, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [section, setSection] = useState<Section>(initial?.section ?? defaultSection);
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? "medium");
  const [project, setProject] = useState(initial?.project ?? "");
  const [dueDate, setDueDate] = useState(initial?.due_date ?? "");
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState<string[]>([]);

  useEffect(() => {
    getProjects(module)
      .then((ps) => setProjects(ps.map((p) => p.name)))
      .catch(() => {});
  }, [module]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || null,
        module,
        section,
        priority,
        project: project || null,
        due_date: dueDate || null,
        position: initial?.position ?? 0,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          autoFocus
          type="text"
          placeholder="Título de la tarea"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500"
          required
        />
      </div>

      <div>
        <textarea
          placeholder="Descripción (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-zinc-500 mb-1">Sección</label>
          <select
            value={section}
            onChange={(e) => setSection(e.target.value as Section)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
          >
            {SECTIONS.map((s) => (
              <option key={s} value={s}>{SECTION_LABELS[s]}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 mb-1">Prioridad</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {projects.length > 0 && (
          <div>
            <label className="block text-xs text-zinc-500 mb-1">Proyecto</label>
            <select
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
            >
              <option value="">Sin proyecto</option>
              {projects.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        )}

        <div className={projects.length > 0 ? "" : "col-span-2"}>
          <label className="block text-xs text-zinc-500 mb-1">Fecha límite</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-zinc-500 [color-scheme:dark]"
          />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2 rounded-lg text-sm text-zinc-400 hover:text-white border border-border hover:border-zinc-500 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading || !title.trim()}
          className="flex-1 py-2 rounded-lg text-sm font-medium bg-white text-black hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Guardando…" : initial ? "Guardar cambios" : "Crear tarea"}
        </button>
      </div>
    </form>
  );
}
