"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  active: boolean;
  scrollProgress: number;
  onReady: () => void;
};

function seeded(index: number) {
  return (Math.sin(index * 12.9898) * 43758.5453) % 1;
}

const FOLIAGE = [
  { position: [0, 3.05, 0], radius: 1.02, color: "#2d6a4f" },
  { position: [-0.92, 2.62, 0.28], radius: 0.78, color: "#40916c" },
  { position: [0.95, 2.5, -0.22], radius: 0.82, color: "#1f5a42" },
  { position: [0.16, 2.28, 0.86], radius: 0.7, color: "#43a06f" },
  { position: [-0.34, 2.2, -0.82], radius: 0.66, color: "#1b4d3a" },
  { position: [0.62, 3.32, 0.42], radius: 0.56, color: "#4fae7b" },
  { position: [-0.7, 3.36, -0.3], radius: 0.5, color: "#357f5c" },
] as const;

const BRANCHES = [
  { position: [-0.42, 1.9, 0.1], rotation: [0, 0, 0.72], length: 1.1 },
  { position: [0.46, 2.06, -0.12], rotation: [0, 0, -0.66], length: 1.0 },
  { position: [0.06, 2.2, 0.44], rotation: [-0.7, 0, 0.1], length: 0.86 },
] as const;

/** Grass tufts and boulders scattered across the island so the silhouette reads as terrain. */
const SCATTER = Array.from({ length: 16 }, (_, index) => {
  const angle = (index / 16) * Math.PI * 2 + seeded(index) * 0.6;
  const radius = 1.35 + Math.abs(seeded(index + 40)) * 1.5;
  return {
    position: [
      Math.cos(angle) * radius,
      0.42,
      Math.sin(angle) * radius * 0.74,
    ] as [number, number, number],
    scale: 0.12 + Math.abs(seeded(index + 90)) * 0.2,
    tall: index % 3 === 0,
  };
});

function HeroTree() {
  return (
    <group position={[0, 0.34, 0]}>
      <mesh position={[0, 0.18, 0]}>
        <coneGeometry args={[0.46, 0.6, 7]} />
        <meshStandardMaterial color="#4a3122" roughness={0.95} flatShading />
      </mesh>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.3, 2.1, 7]} />
        <meshStandardMaterial color="#5f3d2b" roughness={0.92} flatShading />
      </mesh>
      {BRANCHES.map((branch, index) => (
        <mesh
          key={index}
          position={branch.position as unknown as [number, number, number]}
          rotation={branch.rotation as unknown as [number, number, number]}
        >
          <cylinderGeometry args={[0.05, 0.1, branch.length, 5]} />
          <meshStandardMaterial color="#553725" roughness={0.92} flatShading />
        </mesh>
      ))}
      {FOLIAGE.map((leaf, index) => (
        <mesh
          key={index}
          position={leaf.position as unknown as [number, number, number]}
          castShadow
        >
          <icosahedronGeometry args={[leaf.radius, 1]} />
          <meshStandardMaterial
            color={leaf.color}
            roughness={0.84}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

function Island() {
  return (
    <group position={[2.2, -0.2, 0.5]}>
      <mesh receiveShadow castShadow scale={[3.25, 0.62, 2.45]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#2f7a56" roughness={0.9} flatShading />
      </mesh>
      <mesh position={[0, -0.36, 0]} scale={[3.05, 0.5, 2.3]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#1b4d3a" roughness={0.96} flatShading />
      </mesh>
      <mesh
        position={[0, -1.72, 0]}
        scale={[2.05, 1.9, 1.55]}
        rotation={[0, 0.35, Math.PI]}
      >
        <coneGeometry args={[1, 2.4, 7]} />
        <meshStandardMaterial color="#0a271d" roughness={1} flatShading />
      </mesh>
      <mesh
        position={[0.4, -3.05, -0.2]}
        scale={[0.7, 1.1, 0.6]}
        rotation={[0, 0.9, Math.PI]}
      >
        <coneGeometry args={[1, 2, 6]} />
        <meshStandardMaterial color="#061b14" roughness={1} flatShading />
      </mesh>
      {SCATTER.map((item, index) =>
        item.tall ? (
          <mesh
            key={index}
            position={item.position}
            scale={[item.scale, item.scale * 2.6, item.scale]}
          >
            <coneGeometry args={[1, 2, 5]} />
            <meshStandardMaterial
              color="#4fae7b"
              roughness={0.88}
              flatShading
            />
          </mesh>
        ) : (
          <mesh key={index} position={item.position} scale={item.scale}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color="#26654a"
              roughness={0.95}
              flatShading
            />
          </mesh>
        ),
      )}
      <HeroTree />
    </group>
  );
}

/** Soft cloud bank the island floats above; also the section's visual floor. */
function CloudSea() {
  const clouds = useMemo(
    () =>
      Array.from({ length: 6 }, (_, index) => ({
        position: [
          -3.4 + index * 1.9 + seeded(index + 3) * 0.9,
          -4.3 + seeded(index + 12) * 0.5,
          -1.5 + seeded(index + 21) * 2.4,
        ] as [number, number, number],
        scale: 1.5 + Math.abs(seeded(index + 33)) * 1.4,
      })),
    [],
  );

  return (
    <group>
      {clouds.map((cloud, index) => (
        <mesh
          key={index}
          position={cloud.position}
          scale={[cloud.scale * 3.2, cloud.scale * 0.42, cloud.scale]}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#123c2c"
            roughness={1}
            flatShading
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Drifting motes; gold near the canopy, mint in the deep background. */
function Fireflies({
  count,
  color,
  size,
  spread,
}: {
  count: number;
  color: string;
  size: number;
  spread: [number, number, number];
}) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = seeded(index + 1) * spread[0];
      values[index * 3 + 1] = seeded(index + 101) * spread[1];
      values[index * 3 + 2] = seeded(index + 211) * spread[2];
    }
    return values;
  }, [count, spread]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * The island is the scroll anchor for the whole page: as the hero leaves, it sinks into the
 * cloud sea, shrinks and spins away, handing the "growth" over to the about section's tree.
 */
function FloatingIsland({
  active,
  scrollProgress,
}: {
  active: boolean;
  scrollProgress: number;
}) {
  const group = useRef<THREE.Group>(null);
  const motes = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useEffect(() => invalidate(), [invalidate, scrollProgress]);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.elapsedTime;
    const eased = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);

    group.current.position.y =
      -0.85 + Math.sin(time * 0.34) * 0.09 - eased * 3.2;
    group.current.position.x = 4.35 + eased * 0.6;
    group.current.rotation.y =
      -0.18 + Math.sin(time * 0.16) * 0.05 + eased * 0.85;
    group.current.rotation.z = -0.02 + eased * 0.12;
    const scale = 1 - eased * 0.28;
    group.current.scale.setScalar(scale);

    if (motes.current) {
      motes.current.rotation.y = time * 0.03;
      motes.current.position.y = eased * -1.4;
    }

    if (active) invalidate();
  });

  return (
    <>
      <group ref={group} position={[4.35, -0.85, -0.4]}>
        <Island />
      </group>
      <group ref={motes} position={[-7, -4.2, -4]}>
        <Fireflies
          count={220}
          color="#95d5b2"
          size={0.028}
          spread={[19, 11, 7]}
        />
      </group>
      <group position={[0.9, -2, 0.6]}>
        <Fireflies
          count={90}
          color="#ffd980"
          size={0.038}
          spread={[7, 5.6, 3]}
        />
      </group>
    </>
  );
}

function Rig({ scrollProgress }: { scrollProgress: number }) {
  const { camera, invalidate } = useThree();

  useFrame(() => {
    const eased = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);
    camera.position.z = 11.6 - eased * 2.2;
    camera.position.y = 0.55 + eased * 1.8;
    camera.lookAt(2.3, -0.4 - eased * 1.9, 0);
  });

  useEffect(() => invalidate(), [invalidate, scrollProgress]);

  return null;
}

function Scene({ active, scrollProgress, onReady }: HeroSceneProps) {
  const { invalidate } = useThree();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onReady();
      invalidate();
    }, 900);
    return () => window.clearTimeout(timer);
  }, [invalidate, onReady]);

  return (
    <>
      <color attach="background" args={["#061b14"]} />
      <fog attach="fog" args={["#061b14", 12, 26]} />
      <ambientLight intensity={1.05} />
      <hemisphereLight args={["#bff0d4", "#06231a", 1.1]} />
      <directionalLight
        position={[-5, 8, 5]}
        color="#ffe6ab"
        intensity={2.4}
        castShadow
      />
      <pointLight
        position={[4.5, 1.5, 3]}
        color="#67d6d0"
        intensity={9}
        distance={9}
      />
      <pointLight
        position={[1.2, 3.4, 1.6]}
        color="#f2b84b"
        intensity={6}
        distance={7}
      />
      <CloudSea />
      <FloatingIsland active={active} scrollProgress={scrollProgress} />
      <Rig scrollProgress={scrollProgress} />
    </>
  );
}

export default function HeroScene(props: HeroSceneProps) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop="demand"
      dpr={[1, 1.25]}
      camera={{ position: [0, 0.55, 11.6], fov: 45 }}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        alpha: false,
      }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
