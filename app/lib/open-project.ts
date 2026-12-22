import type { ArtId } from "../data/portfolio";

const EVENT = "project:open";

/** Lets any section open a project sheet without sharing React state. */
export function openProject(id: ArtId) {
  window.dispatchEvent(new CustomEvent<ArtId>(EVENT, { detail: id }));
}

export function onOpenProject(handler: (id: ArtId) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<ArtId>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
