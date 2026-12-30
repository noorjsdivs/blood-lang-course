import { CanvasTexture, SRGBColorSpace } from "three";

const SIZE = 1024;
const MIDDLE = SIZE / 2;

export type CoinArt = { face: CanvasTexture; glow: CanvasTexture; sign: CanvasTexture };

/** Draws the pictures for one coin: the metal, the part that glows, and the raised taka sign. */
export function drawCoin(name: string, seed: number, font: string): CoinArt {
  return {
    face: paint((ctx) => {
      ctx.fillStyle = "#4a4440";
      ctx.fillRect(0, 0, SIZE, SIZE);
      arcs(ctx, seed, ["#2b2724", "#625a54", "#37322e"]);
      ctx.strokeStyle = "#1f1b19";
      ctx.lineWidth = 118;
      circle(ctx, 436);
      ctx.fillStyle = "#b9afa6";
      writeAround(ctx, name, 420, `600 58px ${font}`);
    }),
    glow: paint((ctx) => {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, SIZE, SIZE);
      const melt = ctx.createRadialGradient(MIDDLE, MIDDLE, 60, MIDDLE, MIDDLE, 380);
      melt.addColorStop(0, "#ffe066");
      melt.addColorStop(0.75, "#ffae2b");
      melt.addColorStop(1, "#ff5a0a");
      ctx.fillStyle = melt;
      ctx.beginPath();
      ctx.arc(MIDDLE, MIDDLE, 374, 0, Math.PI * 2);
      ctx.fill();
      arcs(ctx, seed, ["#5a2400", "#000000", "#a84a00"]);
    }),
    sign: paint((ctx) => {
      ctx.fillStyle = "white";
      ctx.font = `800 620px ${font}`;
      ctx.textAlign = "center";
      // Center what is really drawn: letters are rarely in the middle of their line.
      const box = ctx.measureText("৳");
      const y = MIDDLE + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2;
      ctx.fillText("৳", MIDDLE, y);
    }),
  };
}

function paint(draw: (ctx: CanvasRenderingContext2D) => void): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function circle(ctx: CanvasRenderingContext2D, radius: number) {
  ctx.beginPath();
  ctx.arc(MIDDLE, MIDDLE, radius, 0, Math.PI * 2);
  ctx.stroke();
}

/** Broken rings, as if the metal was turned on a lathe. The same seed always gives the same coin. */
function arcs(ctx: CanvasRenderingContext2D, seed: number, colors: string[]) {
  let state = seed * 7919 + 17;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
  for (let radius = 40; radius < 372; radius += 9) {
    for (let i = 0; i < 3; i++) {
      const start = random() * Math.PI * 2;
      ctx.strokeStyle = colors[Math.floor(random() * colors.length)] ?? "black";
      ctx.lineWidth = 2 + random() * 6;
      ctx.beginPath();
      ctx.arc(MIDDLE, MIDDLE, radius, start, start + 0.4 + random() * 1.8);
      ctx.stroke();
    }
  }
}

/** Writes the name around the edge, as many times as it fits. */
function writeAround(ctx: CanvasRenderingContext2D, name: string, radius: number, font: string) {
  ctx.font = font;
  ctx.textAlign = "center";
  // Bangla letters join up, so we may only split between whole characters.
  const split = (text: string) => [...new Intl.Segmenter().segment(text)].map((s) => s.segment);
  const once = split(`${name}   `);
  const width = (letters: string[]) => letters.reduce((sum, l) => sum + ctx.measureText(l).width, 0);
  const around = Math.PI * 2 * radius;
  const letters = Array.from({ length: Math.max(1, Math.floor(around / width(once))) }, () => once).flat();
  const stretch = (Math.PI * 2) / width(letters);
  let angle = 0;
  for (const letter of letters) {
    const step = ctx.measureText(letter).width * stretch;
    ctx.save();
    ctx.translate(MIDDLE, MIDDLE);
    ctx.rotate(angle + step / 2);
    ctx.fillText(letter, 0, -radius + 4);
    ctx.restore();
    angle += step;
  }
}
