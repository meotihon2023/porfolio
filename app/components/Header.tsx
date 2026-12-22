"use client";

import { useEffect, useRef, useState } from "react";
import { person } from "../data/portfolio";

const links = [
  { href: "#work", label: "Projects" },
  { href: "#ai", label: "AI workflow" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const tones: Record<string, string> = {
  stage: "text-white",
  light: "bg-paper text-ink",
  ice: "bg-ice text-ink",
  sign: "bg-sign text-white [@media(min-height:780px)]:bg-transparent",
};

/** Takes on the colour of whichever section sits beneath it. */
export default function Header() {
  const [tone, setTone] = useState("stage");
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const watch = () => {
      const cut = -(window.innerHeight - 33);
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) setTone((e.target as HTMLElement).dataset.tone ?? "light");
        },
        { rootMargin: `-32px 0px ${cut}px 0px` },
      );
      document.querySelectorAll("[data-tone]").forEach((el) => io.observe(el));
      return io;
    };
    let io = watch();
    const onResize = () => {
      io.disconnect();
      io = watch();
    };
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${open ? "bg-paper text-ink" : tones[tone]}`}>
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-lg font-extrabold tracking-tight" onClick={() => setOpen(false)}>
          {person.name}
        </a>
        <nav aria-label="Main" className="hidden gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="font-semibold decoration-2 underline-offset-8 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 min-h-11 cursor-pointer px-2 font-bold md:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" aria-label="Main" hidden={!open} className="wrap border-t border-ice pb-6 pt-2 md:hidden">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="block py-2.5 text-2xl font-extrabold tracking-tight" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
