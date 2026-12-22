"use client";

import { useEffect, useRef, useState } from "react";
import { person, projects } from "../../data/portfolio";
import { drawArt, signFont } from "../../lib/art";
import { openProject } from "../../lib/open-project";
import type { Ribbon } from "../../lib/ribbon";
import s from "./stage.module.css";

// Must match the media query in stage.module.css.
const LIVE = "(prefers-reduced-motion: no-preference) and (min-height: 600px) and (scripting: enabled)";
const NAME_OUT = 0.3;
const GRID_IN = 0.62;
const LANDED = 0.9;

const span = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export default function Stage() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const plates = useRef<(HTMLCanvasElement | null)[]>([]);
  const ribbon = useRef<Ribbon | null>(null);
  const wake = useRef<() => void>(() => {});
  const [still, setStill] = useState(false);

  useEffect(() => {
    const trackEl = track.current!;
    const stageEl = stage.current!;
    const canvasEl = canvas.current!;
    const media = window.matchMedia(LIVE);
    const pointer = { x: -1, y: -1 };
    let raf = 0;
    let visible = true;
    let dead = false;
    let building = false;

    const paintDom = (p: number) => {
      const st = stageEl.style;
      st.setProperty("--name", String(span(p, 0.02, NAME_OUT) ** 1.5));
      st.setProperty("--copy", String(1 - span(p, 0.02, 0.12)));
      st.setProperty("--grid", String(span(p, GRID_IN, LANDED)));
      stageEl.dataset.phase = p < 0.12 ? "hero" : p > GRID_IN + 0.1 ? "grid" : "between";
    };

    const target = () => {
      const r = trackEl.getBoundingClientRect();
      return span(-r.top, 0, r.height - stageEl.offsetHeight);
    };

    const loop = (now: number) => {
      raf = 0;
      const r = ribbon.current;
      if (!r || !visible || document.hidden) return;
      const moving = r.frame(now, target(), pointer);
      paintDom(r.progress());
      if (moving) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && ribbon.current) raf = requestAnimationFrame(loop);
    };
    wake.current = kick;

    const measure = () => {
      const r = ribbon.current;
      if (!r) return;
      const o = stageEl.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, o.width < 800 ? 1.75 : 2);
      const slots = plates.current.map((el) => {
        const b = el!.getBoundingClientRect();
        return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height };
      });
      // From under the header to a little way into the capitals of the name.
      const top = name.current!.getBoundingClientRect().top - o.top;
      const size = parseFloat(getComputedStyle(name.current!).fontSize);
      r.resize(o.width, o.height, dpr, slots, [72, top + size * 0.2]);
      kick();
    };

    const drop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      ribbon.current?.dispose();
      ribbon.current = null;
      delete stageEl.dataset.live;
      delete stageEl.dataset.phase;
      stageEl.removeAttribute("style");
    };

    const fail = () => {
      drop();
      setStill(true);
    };

    const build = async () => {
      if (building || ribbon.current || !media.matches) return;
      building = true;
      try {
        const { createRibbon } = await import("../../lib/ribbon");
        await ready;
        if (dead || !media.matches) return;
        ribbon.current = createRibbon(canvasEl, plates.current as HTMLCanvasElement[]);
        stageEl.dataset.live = "";
        measure();
      } catch {
        if (!dead) fail();
      } finally {
        building = false;
      }
    };

    const ready = signFont().then((font) => {
      if (dead) return;
      projects.forEach((p, i) => drawArt(plates.current[i]!, p.id, p.name, font));
    });
    build();

    const onMedia = () => (media.matches ? build() : drop());
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const o = stageEl.getBoundingClientRect();
      pointer.x = e.clientX - o.left;
      pointer.y = e.clientY - o.top;
      kick();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1;
      kick();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      fail();
    };

    // Entries can arrive in batches; only the latest one is current.
    const seen = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) kick();
    });
    seen.observe(stageEl);
    const sized = new ResizeObserver(measure);
    sized.observe(stageEl);
    media.addEventListener("change", onMedia);
    window.addEventListener("scroll", kick, { passive: true });
    document.addEventListener("visibilitychange", kick);
    stageEl.addEventListener("pointermove", onMove);
    stageEl.addEventListener("pointerleave", onLeave);
    canvasEl.addEventListener("webglcontextlost", onLost);

    return () => {
      dead = true;
      seen.disconnect();
      sized.disconnect();
      media.removeEventListener("change", onMedia);
      window.removeEventListener("scroll", kick);
      document.removeEventListener("visibilitychange", kick);
      stageEl.removeEventListener("pointermove", onMove);
      stageEl.removeEventListener("pointerleave", onLeave);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      drop();
    };
  }, []);

  // Both layers share one sticky screen, so the browser cannot scroll to a
  // focused control by itself.
  const reveal = (phase: "hero" | "grid") => {
    const now = stage.current?.dataset.phase;
    if (!now || now === phase) return;
    if (phase === "hero") window.scrollTo({ top: 0 });
    else anchor.current?.scrollIntoView();
  };

  const hover = (i: number, e?: React.PointerEvent<HTMLElement>) => {
    if (e?.pointerType === "touch") return;
    const b = e?.currentTarget.getBoundingClientRect();
    ribbon.current?.hover(
      i,
      b ? (e!.clientX - b.left) / b.width - 0.5 : 0,
      b ? 0.5 - (e!.clientY - b.top) / b.height : 0,
    );
    wake.current();
  };

  return (
    <section ref={track} id="top" data-tone="stage" className={`${s.track} ${still ? s.still : ""}`} aria-label="Introduction and projects">
      <div ref={stage} className={`${s.stage} lit`}>
        <h1 ref={name} className={s.name}>
          <span className={s.line1}>Phan Công</span> <span className={s.line2}>Minh</span>
        </h1>

        <canvas ref={canvas} className={s.gl} aria-hidden="true" />

        <div className={s.intro} onFocus={() => reveal("hero")}>
          <p>{person.intro}</p>
          <div className={s.actions}>
            <a href="#work" className={s.primary}>See projects</a>
            <a href={person.cv} download className={s.secondary}>Download CV</a>
          </div>
        </div>

        <div className={s.work}>
          <div className={s.workHead}>
            <h2 className="h2">Projects</h2>
            <p>Select a project to read what I did.</p>
          </div>
          <ul className={s.grid}>
            {projects.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={s.card}
                  aria-haspopup="dialog"
                  onClick={() => openProject(p.id)}
                  onFocus={() => reveal("grid")}
                  onPointerMove={(e) => hover(i, e)}
                  onPointerLeave={() => hover(-1)}
                >
                  <span className={s.slot}>
                    <canvas
                      ref={(el) => {
                        plates.current[i] = el;
                      }}
                      width={1024}
                      height={640}
                      className={s.plate}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="sr-only">{p.name}: </span>
                  <span className={s.caption}>{p.line}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div ref={anchor} id="work" className={s.anchor} />
      <div className={s.leaving} data-tone="leaving" data-section="#work" aria-hidden="true" />
    </section>
  );
}
