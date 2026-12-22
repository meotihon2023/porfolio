"use client";

import { useEffect, useRef } from "react";
import { projects } from "../data/portfolio";
import { drawArt, signFont } from "../lib/art";
import type { Ribbon } from "../lib/ribbon";

const WHEN = "(prefers-reduced-motion: no-preference) and (min-width: 1000px)";

/** The ribbon from the opening, whole again. Decorative; built only when near. */
export default function ClosingRibbon() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const media = window.matchMedia(WHEN);
    const pointer = { x: -1, y: -1 };
    let ribbon: Ribbon | null = null;
    let raf = 0;
    let near = false;
    let dead = false;
    let busy = false;

    const loop = (now: number) => {
      raf = 0;
      if (!ribbon || !near || document.hidden) return;
      const r = canvas.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      if (ribbon.frame(now, progress, pointer)) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && ribbon) raf = requestAnimationFrame(loop);
    };
    const fit = () => {
      if (!ribbon || !canvas.clientWidth) return;
      ribbon.resize(canvas.clientWidth, canvas.clientHeight, Math.min(devicePixelRatio || 1, 2), []);
      kick();
    };
    const drop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      ribbon?.dispose();
      ribbon = null;
    };
    const build = async () => {
      if (busy || ribbon || !near || !media.matches) return;
      busy = true;
      try {
        const [{ createRibbon }, font] = await Promise.all([import("../lib/ribbon"), signFont()]);
        if (dead || !media.matches) return;
        const art = projects.map((p) => {
          const c = document.createElement("canvas");
          drawArt(c, p.id, p.name, font);
          return c;
        });
        ribbon = createRibbon(canvas, art, "loop");
        fit();
      } catch {
        // No WebGL: the footer is complete without it.
      } finally {
        busy = false;
      }
    };

    const seen = new IntersectionObserver((entries) => {
      near = entries[entries.length - 1].isIntersecting;
      if (near) {
        build();
        kick();
      }
    });
    seen.observe(canvas.parentElement!);
    const sized = new ResizeObserver(fit);
    sized.observe(canvas);
    const onMedia = () => (media.matches ? build() : drop());
    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = Math.max(0, e.clientX - r.left);
      pointer.y = e.clientY - r.top;
      kick();
    };
    media.addEventListener("change", onMedia);
    host.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", kick, { passive: true });
    document.addEventListener("visibilitychange", kick);

    return () => {
      dead = true;
      seen.disconnect();
      sized.disconnect();
      media.removeEventListener("change", onMedia);
      host.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", kick);
      document.removeEventListener("visibilitychange", kick);
      drop();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute right-0 top-0 hidden h-[34rem] w-[60%] motion-safe:min-[1000px]:block"
    />
  );
}
