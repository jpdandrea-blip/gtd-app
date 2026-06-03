"use client";

import { useState } from "react";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";
import { createProject, deleteProject, renameProject } from "@/lib/projects";
import type { Project, Module } from "@/types";

interface ProjectManagerProps {
  module: Module;
  initialProjects: Project[];
  label: string;
}

export function ProjectManager({ module, initialProjects, label }: ProjectManagerProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setAdding(true);
    try {
      const p = await createProject(newName, module);
      setProjects((prev) => [...prev, p]);
      setNewName("");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteProject(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const startEdit = (p: Project) => {
    setEditingId(p.id);
    setEditName(p.name);
  };

  const confirmEdit = async (id: string) => {
    if (!editName.trim()) return;
    const updated = await renameProject(id, editName);
    setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
    setEditingId(null);
  };

  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">{label}</h2>

      <div className="space-y-1 mb-3">
        {projects.length === 0 && (
          <p className="text-xs text-zinc-700 py-2">Sin proyectos. Agregá uno abajo.</p>
        )}
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-2 group bg-surface-2 rounded-lg px-3 py-2 border border-border"
          >
            {editingId === p.id ? (
              <>
                <input
                  autoFocus
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") confirmEdit(p.id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  className="flex-1 bg-transparent text-sm text-white focus:outline-none"
                />
                <button onClick={() => confirmEdit(p.id)} className="text-zinc-400 hover:text-white p-1 rounded">
                  <Check size={13} />
                </button>
                <button onClick={() => setEditingId(null)} className="text-zinc-600 hover:text-white p-1 rounded">
                  <X size={13} />
                </button>
              </>
            ) : (
              <>
                <span className="flex-1 text-sm text-zinc-200">{p.name}</span>
                <button
                  onClick={() => startEdit(p)}
                  className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-white p-1 rounded transition-all"
                >
                  <Pencil size={13} />
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 p-1 rounded transition-all"
                >
                  <Trash2 size={13} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Add new */}
      <div className="flex gap-2">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleAdd(); }}
          placeholder={`Nuevo proyecto en ${label.toLowerCase()}...`}
          className="flex-1 bg-surface-2 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
        />
        <button
          onClick={handleAdd}
          disabled={adding || !newName.trim()}
          className="px-3 py-2 bg-surface-2 border border-border rounded-lg text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}
