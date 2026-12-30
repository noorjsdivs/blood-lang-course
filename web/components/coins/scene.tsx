"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CanvasTexture, type Group, MathUtils, PMREMGenerator, Vector3 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Account } from "../../lib/api";
import { useReducedMotion } from "../../lib/motion";
import { Coin, type Slot } from "./coin";
import { FlyingCoins, LANDING_MS } from "./flying-coins";

/** A finished transfer to show. `key` is new every time, so sending twice shows it twice. */
export type Flight = { key: number; from: number; to: number };

// The first place is for the open wallet: in front, large, and facing the viewer.
const SLOTS: [Slot, ...Slot[]] = [
  { position: [0.1, -0.4, 1.5], turn: [-0.12, -0.32, 0.05], scale: 1.42 },
  { position: [-1.55, 1.4, -0.3], turn: [0.55, 0.75, 0.3], scale: 1.05 },
  { position: [1.75, 1.3, -0.6], turn: [-0.35, -0.7, -0.2], scale: 1.12 },
  { position: [-2.1, -1.5, -1], turn: [-0.5, 0.6, 0.1], scale: 0.95 },
  { position: [2.3, -1.3, -1.1], turn: [0.4, -0.6, 0.2], scale: 0.95 },
  { position: [0.1, 2.3, -2], turn: [0.6, 0.2, 0], scale: 0.9 },
];

type Props = { accounts: Account[]; activeId: number; flight: Flight | null; onPick: (id: number) => void };

export default function Scene({ accounts, activeId, flight, onPick }: Props) {
  const still = useReducedMotion();
  const font = useCoinFont(accounts);
  if (!font) return null;
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 9], fov: 36 }} frameloop={still ? "demand" : "always"} style={{ touchAction: "pan-y" }}>
      <Lights />
      <Stage still={still}>
        <Coins accounts={accounts} activeId={activeId} flight={flight} onPick={onPick} still={still} font={font} />
      </Stage>
    </Canvas>
  );
}

function Coins({ accounts, activeId, flight, onPick, still, font }: Props & { still: boolean; font: string }) {
  const halo = useMemo(makeHalo, []);
  const positions = useRef(new Map<number, Vector3>());
  const landed = useLandings(flight, still);

  // The open wallet first, then the others in their own order.
  const shown = [...accounts].sort((a, b) => Number(b.id === activeId) - Number(a.id === activeId)).slice(0, SLOTS.length);
  const from = flight && positions.current.get(flight.from);
  const to = flight && positions.current.get(flight.to);

  return (
    <>
      {shown.map((account, i) => (
        <Coin
          key={account.id}
          account={account}
          active={account.id === activeId}
          slot={SLOTS[i] ?? SLOTS[0]}
          received={landed.get(account.id) ?? 0}
          still={still}
          font={font}
          halo={halo}
          onPick={() => onPick(account.id)}
          onMoved={(position) => positions.current.set(account.id, position)}
        />
      ))}
      {!still && flight && from && to && <FlyingCoins key={flight.key} from={from} to={to} />}
    </>
  );
}

/** Counts, for each account, how many flights have arrived. */
function useLandings(flight: Flight | null, still: boolean): Map<number, number> {
  const [landed, setLanded] = useState(new Map<number, number>());
  useEffect(() => {
    if (!flight || still) return;
    const timer = setTimeout(() => {
      setLanded((old) => new Map(old).set(flight.to, (old.get(flight.to) ?? 0) + 1));
    }, LANDING_MS);
    return () => clearTimeout(timer);
  }, [flight, still]);
  return landed;
}

/** Fits the coins into any screen shape, and tilts them a little towards the mouse. */
function Stage({ children, still }: { children: ReactNode; still: boolean }) {
  const group = useRef<Group>(null);
  const viewport = useThree((state) => state.viewport);
  const fit = Math.min(1.15, viewport.width / 6.6, viewport.height / 6.1);

  // Follow the mouse on the whole page, not only above the coins.
  const mouse = useRef({ x: 0, y: 0 });
  const follow = useCallback((event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    mouse.current = { x: event.clientX / innerWidth - 0.5, y: event.clientY / innerHeight - 0.5 };
  }, []);
  useEffect(() => {
    if (still) return;
    addEventListener("pointermove", follow);
    return () => removeEventListener("pointermove", follow);
  }, [follow, still]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g || still) return;
    const step = Math.min(delta, 0.1);
    g.rotation.y = MathUtils.damp(g.rotation.y, mouse.current.x * 0.5, 3, step);
    g.rotation.x = MathUtils.damp(g.rotation.x, mouse.current.y * 0.35, 3, step);
  });

  return <group ref={group} scale={fit}>{children}</group>;
}

function Lights() {
  const { gl, scene, invalidate } = useThree();
  // Metal only looks like metal when it has something to reflect.
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const room = generator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = room.texture;
    scene.environmentIntensity = 0.55;
    invalidate();
    return () => {
      scene.environment = null;
      room.dispose();
      generator.dispose();
    };
  }, [gl, scene, invalidate]);
  return (
    <>
      <directionalLight position={[-4, 6, 6]} intensity={1.8} />
      <pointLight position={[0.2, 0.4, 0]} color="#ff7a1f" intensity={6} distance={5} />
    </>
  );
}

function makeHalo(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const glow = ctx.createRadialGradient(128, 128, 60, 128, 128, 128);
    glow.addColorStop(0, "rgba(255,122,31,1)");
    glow.addColorStop(0.45, "rgba(255,100,15,0.3)");
    glow.addColorStop(1, "rgba(255,80,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new CanvasTexture(canvas);
}

/** The page's font, once the letters we draw have been downloaded. */
function useCoinFont(accounts: Account[]): string | null {
  const [font, setFont] = useState<string | null>(null);
  const letters = `৳${accounts.map((a) => a.name).join("")}`;
  useEffect(() => {
    let current = true;
    const family = getComputedStyle(document.body).fontFamily;
    const ready = () => current && setFont(family);
    Promise.all([document.fonts.load(`800 100px ${family}`, letters), document.fonts.load(`600 100px ${family}`, letters)]).then(ready, ready);
    return () => {
      current = false;
    };
  }, [letters]);
  return font;
}
