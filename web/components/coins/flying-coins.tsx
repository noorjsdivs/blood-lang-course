import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { type Group, Vector3 } from "three";

const COUNT = 6;
const FLIGHT = 0.8; // seconds
const GAP = 0.07;
export const LANDING_MS = FLIGHT * 1000;

type Props = { from: Vector3; to: Vector3 };

/** Small coins that jump from the sender's coin to the receiver's. */
export function FlyingCoins({ from, to }: Props) {
  const group = useRef<Group>(null);
  const age = useRef(0);

  useFrame((_, delta) => {
    age.current += Math.min(delta, 0.1);
    group.current?.children.forEach((coin, i) => {
      const t = (age.current - i * GAP) / FLIGHT;
      coin.visible = t > 0 && t < 1;
      if (!coin.visible) return;
      const eased = t * t * (3 - 2 * t);
      coin.position.lerpVectors(from, to, eased);
      coin.position.z += Math.sin(t * Math.PI) * 1.6; // towards the viewer, over the other coins
      coin.position.y += Math.sin(t * Math.PI) * 0.7;
      coin.rotation.set(t * 9 + i, t * 5, 0);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: COUNT }, (_, i) => (
        <mesh key={i} visible={false}>
          <cylinderGeometry args={[0.13, 0.13, 0.035, 32]} />
          <meshStandardMaterial color="#ffb347" emissive="#ff7a14" emissiveIntensity={1.1} metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
