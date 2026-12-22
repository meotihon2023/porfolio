"use client";

import { projects, type ArtId } from "../data/portfolio";
import { openProject } from "../lib/open-project";
import { plates } from "../lib/plates";

export default function ProjectChip({ id }: { id: ArtId }) {
  const { bg, fg } = plates[id];
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openProject(id)}
      style={{ background: id === "parking" ? "#fff" : bg, color: fg }}
      className="chip"
    >
      {projects.find((p) => p.id === id)!.name}
    </button>
  );
}
