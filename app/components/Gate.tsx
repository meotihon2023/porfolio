"use client";

import { useEffect, useRef, useState } from "react";
import { flow } from "../data/portfolio";
import s from "./gate.module.css";

const DRIVE = 620;

/**
 * The visitor plays the reviewer: each draft waits at a car-park barrier
 * until it is approved.
 */
export default function Gate() {
  const [step, setStep] = useState(0);
  const [moving, setMoving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = step === flow.length;

  useEffect(() => () => clearTimeout(timer.current), []);

  const press = () => {
    if (moving) return;
    if (done) return setStep(0);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return setStep(step + 1);
    setMoving(true);
    timer.current = setTimeout(() => {
      setStep(step + 1);
      setMoving(false);
    }, DRIVE);
  };

  return (
    <div>
      <div className={s.lane} data-open={moving || done || undefined} data-done={done || undefined}>
        {!done && (
          <div key={step} className={s.draft} data-moving={moving || undefined}>
            <span className={s.draftLabel}>Draft by Claude</span>
            <span className={s.draftName}>{flow[step]}</span>
            <i /><i />
          </div>
        )}
        <div className={s.post} aria-hidden="true">
          <div className={s.arm} />
          <div className={s.base}><i className={s.lamp} /></div>
        </div>
        {done && <p className={s.clear}>All eight steps reviewed by a person.</p>}
      </div>

      <div className={s.controls}>
        <button type="button" onClick={press} className={s.approve} aria-disabled={moving}>
          {done ? "Start again" : "Approve"}
        </button>
        <p aria-live="polite">
          {done ? "The road is clear." : `${flow[step]} is waiting for your review.`}
        </p>
      </div>

      <ol className={s.steps}>
        {flow.map((f, i) => (
          <li key={f} data-state={i < step ? "done" : i === step ? "now" : undefined} aria-current={i === step ? "step" : undefined}>
            <span className={s.num}>{i + 1}</span>
            {f}
            {i < step && <span className="sr-only"> (approved)</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}
