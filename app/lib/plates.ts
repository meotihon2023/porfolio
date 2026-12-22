import type { ArtId } from "../data/portfolio";

/**
 * One colour identity per project, shared by the 3D plates, the chips in
 * Experience, the project sheet and the social image.
 * `tint` is the plate colour mixed far into white, for large quiet areas.
 */
export const plates: Record<ArtId, { bg: string; fg: string; tint: string }> = {
  parking: { bg: "#ebf0f9", fg: "#091434", tint: "#ebf0f9" },
  skills: { bg: "#091434", fg: "#ffffff", tint: "#e1e7f4" },
  chat: { bg: "#ff8066", fg: "#091434", tint: "#ffe7e1" },
  sheet: { bg: "#74dfb9", fg: "#091434", tint: "#dcf6ec" },
  travel: { bg: "#fec13e", fg: "#091434", tint: "#fff0cd" },
  shop: { bg: "#9dbefa", fg: "#091434", tint: "#e0ebff" },
};
