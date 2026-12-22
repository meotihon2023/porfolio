"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../../data/portfolio";
import { onOpenProject } from "../../lib/open-project";
import ProjectSheet from "./ProjectSheet";

/** All project sheets, server-rendered so their text can be indexed. */
export default function ProjectSheets() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(
    () =>
      onOpenProject((id) => {
        opener.current = document.activeElement as HTMLElement | null;
        setOpen(projects.findIndex((p) => p.id === id));
      }),
    [],
  );

  // A sheet also closes when moving to the next one, so only the sheet that
  // is still current may end the browsing and hand focus back.
  const close = useCallback((i: number) => {
    setOpen((current) => {
      if (current !== i) return current;
      queueMicrotask(() => opener.current?.focus({ preventScroll: true }));
      return null;
    });
  }, []);

  return projects.map((p, i) => {
    const after = (i + 1) % projects.length;
    return (
      <ProjectSheet
        key={p.id}
        project={p}
        next={projects[after].name}
        open={open === i}
        onClose={() => close(i)}
        onNext={() => setOpen(after)}
      />
    );
  });
}
