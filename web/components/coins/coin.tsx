import { type ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useMemo, useRef } from "react";
import {
  Color,
  ExtrudeGeometry,
  type Group,
  MathUtils,
  type MeshBasicMaterial,
  type MeshStandardMaterial,
  Quaternion,
  Shape,
  type SpriteMaterial,
  type Texture,
  Vector3,
} from "three";
import type { Account } from "../../lib/api";
import { drawCoin } from "./coin-texture";
import { MOST_TIPPED, poseOf } from "./ring";

type Props = {
  account: Account;
  active: boolean;
  /** The place in the ring, and the seconds that the ring has been turning. */
  index: number;
  time: RefObject<number>;
  hovered: boolean;
  /** Goes up by one each time this account receives money. */
  received: number;
  still: boolean;
  font: string;
  halo: Texture;
  onPick: () => void;
  onHover: (on: boolean) => void;
  onMoved: (position: Vector3) => void;
};

const COLD = new Color("#2a2522");
const HOT = new Color("#ff8a1f");
const EDGE = makeEdge();
const TURN = Math.PI * 2;
// Thin copies of the taka sign, stacked up to make it stand out from the coin.
const LAYERS = [0, 1, 2, 3, 4, 5, 6];

export function Coin({ account, active, index, time, hovered, received, still, font, halo, onPick, onHover, onMoved }: Props) {
  const group = useRef<Group>(null);
  const body = useRef<Group>(null); // the part that tips. The light behind it does not
  // The front is dark metal that glows when the coin tips. The back is always molten.
  const melt = useRef<MeshStandardMaterial>(null);
  const ring = useRef<MeshBasicMaterial>(null);
  const shine = useRef<SpriteMaterial>(null);
  const heat = useRef(active ? 1 : 0);
  const spin = useRef({ now: 0, goal: 0 });
  const turned = useMemo(() => ({ outward: new Vector3(), tip: new Quaternion() }), []);
  const invalidate = useThree((state) => state.invalidate);

  const art = useMemo(() => drawCoin(account.name, account.id, font), [account.name, account.id, font]);
  useEffect(() => () => Object.values(art).forEach((texture) => texture.dispose()), [art]);

  // One full turn when money arrives.
  useEffect(() => {
    if (received > 0) spin.current.goal += TURN;
  }, [received]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  // With reduced motion there is no animation loop, so ask for one new picture.
  useEffect(() => invalidate(), [active, index, hovered, invalidate]);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g || !body.current) return;
    // `ease` moves a value part of the way to its goal. The speed is the same at any frame rate.
    const ease = (now: number, goal: number, speed = 4) =>
      still ? goal : MathUtils.damp(now, goal, speed, Math.min(delta, 0.1));

    const pose = poseOf(index, time.current);
    g.position.set(...pose.position);
    g.scale.setScalar(ease(g.scale.x, active ? 1.3 : hovered ? 1.22 : 1.12));

    // Tip towards where the coin is going. A coin that gets money also makes one full turn.
    spin.current.now = ease(spin.current.now, spin.current.goal, 3);
    turned.outward.set(...pose.outward);
    body.current.quaternion.copy(turned.tip.setFromAxisAngle(turned.outward, pose.tip + spin.current.now));

    // The more a coin tips, the more it glows. The open wallet always glows, so you can find it.
    const tipped = MathUtils.smoothstep(pose.tip, 0.25, MOST_TIPPED * 0.75);
    heat.current = ease(heat.current, active ? 0.75 : hovered ? 0.4 : 0);
    const glow = Math.max(tipped, heat.current);
    if (melt.current) melt.current.emissiveIntensity = glow * 1.5;
    if (ring.current) ring.current.color.lerpColors(COLD, HOT, glow);
    if (shine.current) shine.current.opacity = Math.max(tipped * 0.32, heat.current * 0.6);
    onMoved(g.position);
  });

  const stop = (event: ThreeEvent<PointerEvent | MouseEvent>) => event.stopPropagation();

  return (
    <group
      ref={group}
      onClick={(event) => { stop(event); onPick(); }}
      onPointerOver={(event) => { stop(event); onHover(true); }}
      onPointerOut={() => onHover(false)}
    >
      <group ref={body}>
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
                emissiveIntensity={side === 0 ? 0 : 1.35}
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
              <meshBasicMaterial ref={side === 0 ? ring : undefined} color={side === 0 ? COLD : HOT} toneMapped={false} />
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
      </group>
      <sprite scale={2.9} position-z={-1} raycast={() => null}>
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
