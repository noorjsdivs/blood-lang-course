import { type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Color,
  ExtrudeGeometry,
  type Group,
  MathUtils,
  type MeshBasicMaterial,
  type MeshStandardMaterial,
  Shape,
  type SpriteMaterial,
  type Texture,
  Vector3,
} from "three";
import type { Account } from "../../lib/api";
import { drawCoin } from "./coin-texture";

export type Slot = { position: [number, number, number]; turn: [number, number, number]; scale: number };

type Props = {
  account: Account;
  active: boolean;
  slot: Slot;
  /** Goes up by one each time this account receives money. */
  received: number;
  still: boolean;
  font: string;
  halo: Texture;
  onPick: () => void;
  onMoved: (position: Vector3) => void;
};

const COLD = new Color("#2a2522");
const HOT = new Color("#ff8a1f");
const EDGE = makeEdge();
// Thin copies of the taka sign, stacked up to make it stand out from the coin.
const LAYERS = [0, 1, 2, 3, 4, 5, 6];

export function Coin({ account, active, slot, received, still, font, halo, onPick, onMoved }: Props) {
  const group = useRef<Group>(null);
  const melt = useRef<MeshStandardMaterial>(null);
  const ring = useRef<MeshBasicMaterial>(null);
  const shine = useRef<SpriteMaterial>(null);
  const heat = useRef(active ? 1 : 0);
  const spin = useRef({ now: 0, goal: 0 });
  const [hovered, setHovered] = useState(false);
  const invalidate = useThree((state) => state.invalidate);

  const art = useMemo(() => drawCoin(account.name, account.id, font), [account.name, account.id, font]);
  useEffect(() => () => Object.values(art).forEach((texture) => texture.dispose()), [art]);

  // One full turn when the wallet is opened, and one when money arrives.
  useEffect(() => {
    if (active) spin.current.goal += Math.PI * 2;
  }, [active]);
  useEffect(() => {
    if (received > 0) spin.current.goal += Math.PI * 2;
  }, [received]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  // With reduced motion there is no animation loop, so ask for one new picture.
  useEffect(() => invalidate(), [active, slot, hovered, invalidate]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const time = still ? 0 : clock.elapsedTime + account.id * 2.1;
    // `ease` moves a value part of the way to its goal. The speed is the same at any frame rate.
    const ease = (now: number, goal: number, speed = 4) =>
      still ? goal : MathUtils.damp(now, goal, speed, Math.min(delta, 0.1));

    const [x, y, z] = slot.position;
    g.position.set(ease(g.position.x, x), ease(g.position.y, y + Math.sin(time * 0.8) * 0.09), ease(g.position.z, z + (hovered ? 0.35 : 0)));
    g.scale.setScalar(ease(g.scale.x, slot.scale));

    spin.current.now = ease(spin.current.now, spin.current.goal, 3);
    const calm = hovered ? 0.35 : 1; // a coin under the mouse turns to face you
    g.rotation.x = ease(g.rotation.x, slot.turn[0] * calm + Math.sin(time * 0.6) * 0.07);
    g.rotation.z = ease(g.rotation.z, slot.turn[2] * calm);
    g.rotation.y = slot.turn[1] * calm + spin.current.now + Math.sin(time * 0.5) * 0.12;

    heat.current = ease(heat.current, active ? 1 : hovered ? 0.45 : 0);
    const flicker = still ? 1 : 0.92 + Math.sin(time * 2.3) * 0.08;
    if (melt.current) melt.current.emissiveIntensity = heat.current * 1.5 * flicker;
    if (ring.current) ring.current.color.lerpColors(COLD, HOT, heat.current);
    if (shine.current) shine.current.opacity = heat.current * 0.55 * flicker;
    onMoved(g.position);
  });

  const stop = (event: ThreeEvent<PointerEvent | MouseEvent>) => event.stopPropagation();

  return (
    <group
      ref={group}
      position={slot.position}
      scale={slot.scale}
      onClick={(event) => { stop(event); onPick(); }}
      onPointerOver={(event) => { stop(event); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
    >
      <mesh geometry={EDGE}>
        <meshStandardMaterial color="#3a3531" metalness={0.95} roughness={0.38} />
      </mesh>
      {[0, Math.PI].map((side) => (
        <group key={side} rotation-y={side}>
          <mesh position-z={0.135}>
            <circleGeometry args={[0.93, 96]} />
            <meshStandardMaterial
              ref={side === 0 ? melt : undefined}
              map={art.face}
              bumpMap={art.face}
              bumpScale={2}
              emissiveMap={art.glow}
              emissive="white"
              emissiveIntensity={0}
              metalness={0.8}
              roughness={0.42}
            />
          </mesh>
          <mesh position-z={0.14}>
            <torusGeometry args={[0.95, 0.035, 12, 96]} />
            <meshStandardMaterial color="#5a534d" metalness={1} roughness={0.3} />
          </mesh>
          <mesh position-z={0.142}>
            <torusGeometry args={[0.735, 0.014, 8, 96]} />
            <meshBasicMaterial ref={side === 0 ? ring : undefined} color={COLD} toneMapped={false} />
          </mesh>
          {LAYERS.map((layer) => (
            <mesh key={layer} position-z={0.143 + layer * 0.012}>
              <planeGeometry args={[1.86, 1.86]} />
              <meshStandardMaterial
                map={art.sign}
                color={layer === LAYERS.length - 1 ? "#6b635c" : "#191614"}
                alphaTest={0.5}
                metalness={0.85}
                roughness={0.35}
              />
            </mesh>
          ))}
        </group>
      ))}
      <sprite scale={3.1} position-z={-0.3} raycast={() => null}>
        <spriteMaterial ref={shine} map={halo} transparent opacity={0} depthWrite={false} />
      </sprite>
    </group>
  );
}

/** The thick edge with small ridges, like a real coin. */
function makeEdge(): ExtrudeGeometry {
  const ridges = 110;
  const shape = new Shape();
  for (let i = 0; i <= ridges * 2; i++) {
    const angle = (i / (ridges * 2)) * Math.PI * 2;
    const radius = i % 2 ? 0.975 : 1;
    if (i === 0) shape.moveTo(radius, 0);
    else shape.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  const depth = 0.2;
  const geometry = new ExtrudeGeometry(shape, { depth, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}
