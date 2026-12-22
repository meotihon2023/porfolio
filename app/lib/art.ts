import type { ArtId } from "../data/portfolio";

/**
 * Project plates, drawn like road signs on a 1024 x 640 canvas.
 * They are illustrations of each product's subject, not screenshots.
 */
export const ART_W = 1024;
export const ART_H = 640;

/** Mirrors the palette in globals.css. */
const C = {
  sign: "#0044c9",
  ink: "#091434",
  paper: "#ffffff",
  ice: "#ebf0f9",
  line: "#c6d2e5",
  coral: "#ff8066",
  jade: "#74dfb9",
  marigold: "#fec13e",
  sky: "#9dbefa",
  pine: "#006548",
};

type Ctx = CanvasRenderingContext2D;

function box(c: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

function stroke(c: Ctx, color: string, width: number, path: () => void) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  path();
  c.stroke();
}

function dot(c: Ctx, x: number, y: number, r: number, fill: string) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

const paint: Record<ArtId, { bg: string; fg: string; draw: (c: Ctx, font: string) => void }> = {
  // A street map with parking signs.
  parking: {
    bg: C.ice,
    fg: C.ink,
    draw(c, font) {
      c.save();
      c.translate(0, 44);
      const road = (w: number, color: string) => {
        stroke(c, color, w, () => {
          c.moveTo(-40, 420);
          c.lineTo(420, 330);
          c.lineTo(1080, 400);
          c.moveTo(300, 700);
          c.lineTo(420, 330);
          c.lineTo(500, 200);
          c.moveTo(760, 700);
          c.lineTo(720, 362);
          c.lineTo(800, -40);
        });
      };
      road(74, C.line);
      road(62, C.paper);
      c.setLineDash([22, 26]);
      road(4, C.line);
      c.setLineDash([]);
      const pin = (x: number, y: number, s: number) => {
        c.fillStyle = C.sign;
        c.beginPath();
        c.moveTo(x - s * 0.26, y - s * 0.32);
        c.lineTo(x, y);
        c.lineTo(x + s * 0.26, y - s * 0.32);
        c.fill();
        box(c, x - s / 2, y - s * 1.28, s, s, s * 0.18, C.sign);
        c.fillStyle = C.paper;
        c.font = `800 ${s * 0.86}px ${font}`;
        c.textAlign = "center";
        c.textBaseline = "alphabetic";
        c.fillText("P", x, y - s * 0.48);
      };
      pin(200, 500, 100);
      pin(590, 530, 100);
      pin(886, 330, 100);
      pin(500, 344, 124);
      c.restore();
    },
  },

  // A frame being turned into a written spec.
  skills: {
    bg: C.ink,
    fg: C.paper,
    draw(c) {
      stroke(c, C.marigold, 7, () => c.rect(76, 270, 330, 270));
      for (const [x, y] of [[76, 270], [406, 270], [76, 540], [406, 540]])
        box(c, x - 14, y - 14, 28, 28, 4, C.marigold);
      box(c, 112, 306, 258, 92, 10, "#24376f");
      box(c, 112, 418, 120, 86, 10, "#24376f");
      box(c, 250, 418, 120, 86, 10, "#24376f");
      stroke(c, C.paper, 9, () => {
        c.moveTo(452, 405);
        c.lineTo(562, 405);
        c.moveTo(530, 371);
        c.lineTo(566, 405);
        c.lineTo(530, 439);
      });
      box(c, 620, 214, 328, 372, 16, C.paper);
      box(c, 656, 254, 180, 24, 6, C.ink);
      [256, 230, 250, 170, 240].forEach((w, i) => {
        const y = 318 + i * 48;
        stroke(c, C.pine, 7, () => {
          c.moveTo(658, y + 2);
          c.lineTo(666, y + 11);
          c.lineTo(682, y - 7);
        });
        box(c, 700, y - 6, w - 46, 15, 6, C.line);
      });
    },
  },

  // A conversation.
  chat: {
    bg: C.coral,
    fg: C.ink,
    draw(c) {
      const bubble = (x: number, y: number, w: number, h: number, fill: string, right: boolean) => {
        box(c, x, y, w, h, 34, fill);
        c.fillStyle = fill;
        c.beginPath();
        const tx = right ? x + w - 70 : x + 70;
        c.moveTo(tx - 26, y + h - 4);
        c.lineTo(tx + 26, y + h - 4);
        c.lineTo(tx + (right ? 34 : -34), y + h + 38);
        c.fill();
      };
      bubble(76, 246, 470, 128, C.paper, false);
      box(c, 122, 284, 350, 18, 8, C.line);
      box(c, 122, 322, 230, 18, 8, C.line);
      bubble(478, 424, 470, 128, C.ink, true);
      dot(c, 640, 488, 17, C.paper);
      dot(c, 713, 488, 17, C.paper);
      dot(c, 786, 488, 17, C.paper);
      dot(c, 548, 244, 30, C.sign);
    },
  },

  // A spreadsheet with ranges filled in.
  sheet: {
    bg: C.jade,
    fg: C.ink,
    draw(c) {
      box(c, 76, 232, 872, 460, 14, C.paper);
      box(c, 76, 232, 872, 54, 14, C.ice);
      const cols = [76, 230, 374, 518, 662, 806, 948];
      stroke(c, C.line, 3, () => {
        cols.slice(1, -1).forEach((x) => {
          c.moveTo(x, 232);
          c.lineTo(x, 700);
        });
        for (let y = 286; y < 660; y += 66) {
          c.moveTo(76, y);
          c.lineTo(948, y);
        }
      });
      [90, 70, 104, 82, 60].forEach((w, i) => box(c, 104, 311 + i * 66, w, 16, 6, C.line));
      const bars: [number, number, number, string][] = [
        [0, 246, 380, C.pine],
        [1, 390, 402, C.sign],
        [2, 246, 256, C.pine],
        [2, 534, 258, C.marigold],
        [3, 318, 474, C.pine],
        [4, 246, 400, C.sign],
      ];
      bars.forEach(([row, x, w, f]) => box(c, x, 299 + row * 66, w, 40, 8, f));
      c.strokeStyle = C.ink;
      c.lineWidth = 6;
      c.strokeRect(518, 418, 288, 66);
      box(c, 797, 475, 18, 18, 2, C.ink);
    },
  },

  // A route between two stops, with a date range picked.
  travel: {
    bg: C.marigold,
    fg: C.ink,
    draw(c) {
      stroke(c, C.ink, 9, () => {
        c.moveTo(110, 520);
        c.bezierCurveTo(170, 250, 380, 230, 452, 420);
      });
      dot(c, 110, 522, 30, C.ink);
      dot(c, 110, 522, 13, C.marigold);
      c.fillStyle = C.sign;
      c.beginPath();
      c.arc(454, 408, 46, Math.PI * 0.86, Math.PI * 0.14);
      c.lineTo(454, 506);
      c.fill();
      dot(c, 454, 408, 17, C.paper);
      box(c, 566, 216, 382, 366, 18, C.paper);
      box(c, 566, 216, 382, 62, 18, C.ink);
      box(c, 566, 252, 382, 26, 0, C.ink);
      const cell = (i: number, row: number) => [604 + i * 51, 322 + row * 60] as const;
      box(c, cell(2, 1)[0] - 24, cell(2, 1)[1] - 24, 51 * 4 + 48, 48, 24, "#ffe7b3");
      for (let r = 0; r < 5; r++)
        for (let i = 0; i < 7; i++) {
          if ((r === 0 && i < 2) || (r === 4 && i > 3)) continue;
          const [x, y] = cell(i, r);
          const end = r === 1 && (i === 2 || i === 6);
          dot(c, x, y, end ? 24 : 9, end ? C.sign : C.line);
        }
    },
  },

  // A product shelf and a cart.
  shop: {
    bg: C.sky,
    fg: C.ink,
    draw(c) {
      const tile = (x: number, fill: string) => box(c, x, 226, 272, 360, 16, fill);
      tile(76, C.paper);
      tile(376, C.marigold);
      tile(676, C.paper);
      // Shirt
      c.fillStyle = C.sign;
      c.beginPath();
      c.moveTo(172, 318);
      c.quadraticCurveTo(212, 346, 252, 318);
      c.lineTo(312, 356);
      c.lineTo(286, 408);
      c.lineTo(262, 396);
      c.lineTo(262, 508);
      c.lineTo(162, 508);
      c.lineTo(162, 396);
      c.lineTo(138, 408);
      c.lineTo(112, 356);
      c.fill();
      // Bag
      stroke(c, C.ink, 11, () => c.arc(512, 372, 40, Math.PI, 0));
      box(c, 436, 372, 152, 138, 14, C.ink);
      // Mug
      stroke(c, C.coral, 17, () => c.arc(858, 424, 34, -Math.PI / 2, Math.PI / 2));
      box(c, 738, 356, 122, 146, 16, C.coral);
      // Cart count
      dot(c, 928, 232, 46, C.pine);
      stroke(c, C.paper, 10, () => {
        c.moveTo(908, 232);
        c.lineTo(923, 248);
        c.lineTo(950, 216);
      });
    },
  },
};

export function drawArt(canvas: HTMLCanvasElement, id: ArtId, title: string, font: string) {
  canvas.width = ART_W;
  canvas.height = ART_H;
  const c = canvas.getContext("2d");
  if (!c) return;
  const { bg, fg, draw } = paint[id];
  c.fillStyle = bg;
  c.fillRect(0, 0, ART_W, ART_H);
  draw(c, font);

  let size = 116;
  c.textAlign = "left";
  c.textBaseline = "alphabetic";
  c.letterSpacing = "-4px";
  do {
    c.font = `800 ${size}px ${font}`;
    size -= 4;
  } while (c.measureText(title).width > ART_W - 152 && size > 40);
  c.fillStyle = fg;
  c.fillText(title, 72, 152);
  c.letterSpacing = "0px";

  // Inner keyline, as on a pressed sign.
  c.strokeStyle = fg;
  c.globalAlpha = 0.9;
  c.lineWidth = 6;
  c.beginPath();
  c.roundRect(18, 18, ART_W - 36, ART_H - 36, 26);
  c.stroke();
  c.globalAlpha = 1;
}

/** Waits for the page typeface so the plates are not lettered in a fallback. */
export async function signFont(): Promise<string> {
  const family = getComputedStyle(document.body).fontFamily;
  try {
    await document.fonts.load(`800 100px ${family}`, "Phan Công 45CM");
  } catch {
    // The fallback family still draws a readable plate.
  }
  return family;
}
