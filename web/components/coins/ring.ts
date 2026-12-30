// How the ring of coins moves. Pure math, so we can test it without a screen.

export const COINS = 5;
export const LAP = 18; // seconds for one lap around the ring
export const WAVE = 9; // seconds until the same coin tips again
export const TIPPING = 5; // seconds from flat, to tipped, and back to flat
export const MOST_TIPPED = (78 * Math.PI) / 180;

const RADIUS = 1.8;
const DEPTHS = [0.45, -0.4, 0.35, -0.5, 0]; // some coins pass in front of others

export type Pose = {
  position: [number, number, number];
  /** The direction from the middle of the ring to the coin. The coin tips around this line. */
  outward: [number, number, number];
  /** 0 is flat, facing the viewer. It never reaches a quarter turn, so the name stays on our side. */
  tip: number;
};

/** Where one coin is after `time` seconds. The ring turns clockwise, and the coins tip one after another. */
export function poseOf(index: number, time: number): Pose {
  const angle = Math.PI / 2 - (index / COINS + time / LAP) * Math.PI * 2;
  const x = Math.cos(angle);
  const y = Math.sin(angle);

  // Seconds until this coin is tipped the most, or since then: between -WAVE / 2 and WAVE / 2.
  const turn = (time - (index * WAVE) / COINS) / WAVE;
  const seconds = (turn - Math.round(turn)) * WAVE;
  const tip = Math.max(0, Math.cos((seconds / TIPPING) * Math.PI)) * MOST_TIPPED;

  return { position: [x * RADIUS, y * RADIUS, DEPTHS[index % COINS] ?? 0], outward: [x, y, 0], tip };
}
