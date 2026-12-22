"use client";

import { useEffect, useRef } from "react";
import type { Project } from "../../data/portfolio";
import { drawArt, signFont } from "../../lib/art";
import s from "./stage.module.css";

export default function ProjectDialog({
  project: p,
  open,
  onClose,
}: {
  project: Project;
  open: boolean;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const plate = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = dialog.current!;
    if (!open) {
      if (el.open) el.close();
      return;
    }
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    signFont().then((font) => plate.current && drawArt(plate.current, p.id, p.name, font));
  }, [open, p]);

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-labelledby={`project-${p.id}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={s.sheet}>
        <div className={s.side}>
          <canvas ref={plate} width={1024} height={640} className={s.sheetPlate} aria-hidden="true" />
          <dl className={s.facts}>
            <div><dt>When</dt><dd>{p.period}</dd></div>
            <div><dt>Where</dt><dd>{p.context}</dd></div>
            <div><dt>Role</dt><dd>{p.role}</dd></div>
            {p.teamSize && <div><dt>Team</dt><dd>{p.teamSize} people</dd></div>}
          </dl>
        </div>
        <div className={s.sheetBody}>
          <h3 id={`project-${p.id}`}>{p.name}</h3>
          <p className={s.sheetLine}>{p.line}</p>
          <ul className={s.points}>
            {p.points.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className={s.tech}><strong>Built with</strong> {p.tech.join(", ")}</p>
        </div>
        <button type="button" className={s.close} onClick={onClose} aria-label="Close project">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>
    </dialog>
  );
}
