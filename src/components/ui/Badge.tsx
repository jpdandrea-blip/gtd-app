"use client";

import { PRIORITY_LABELS, type Priority } from "@/types";

const PRIORITY_STYLE: Record<Priority, string> = {
  high: "bg-red-500/20 text-red-400 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  low: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORITY_STYLE[priority]}`}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

export function ProjectBadge({ project }: { project: string }) {
  return (
    <span className="text-xs px-2 py-0.5 rounded-full bg-surface-3 text-zinc-400 border border-border">
      {project}
    </span>
  );
}
