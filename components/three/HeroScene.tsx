"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  active: boolean;
  scrollProgress: number;
  onReady: () => void;
};

function seeded(index: number) {
  return (Math.sin(index * 12.9898) * 43758.5453) % 1;
}

function BackgroundParticles({ active }: { active: boolean }) {
  const points = useRef<THREE.Points>(null);
  const startedAt = useRef<number | null>(null);
  const { invalidate } = useThree();
  const positions = useMemo(() => {
    const values = new Float32Array(240 * 3);
    for (let index = 0; index < 240; index += 1) {
      values[index * 3] = seeded(index + 1) * 14;
      values[index * 3 + 1] = seeded(index + 101) * 8;
      values[index * 3 + 2] = seeded(index + 211) * 5 - 2;
    }
    return values;
  }, []);

  useFrame((state) => {
    if (!active || !points.current) return;
    startedAt.current ??= state.clock.elapsedTime;
    if (state.clock.elapsedTime - startedAt.current > 2.1) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.018;
    invalidate();
  });

  return (
    <points ref={points} position={[0, 0, -2]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#95d5b2" size={0.025} transparent opacity={0.48} sizeAttenuation />
    </points>
  );
}

function LowPolyTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.11, 0.18, 1.25, 6]} />
        <meshStandardMaterial color="#5f3d2b" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.7, 0]} castShadow>
        <icosahedronGeometry args={[0.75, 1]} />
        <meshStandardMaterial color="#2d6a4f" roughness={0.82} flatShading />
      </mesh>
      <mesh position={[-0.4, 1.45, 0.08]} castShadow>
        <icosahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#40916c" roughness={0.86} flatShading />
      </mesh>
      <mesh position={[0.45, 1.38, -0.04]} castShadow>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial color="#1b4d3a" roughness={0.86} flatShading />
      </mesh>
    </group>
  );
}

function FloatingIsland({ scrollProgress }: { scrollProgress: number }) {
  const island = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useEffect(() => invalidate(), [invalidate, scrollProgress]);

  useFrame((state) => {
    if (!island.current) return;
    island.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.18) * 0.035;
    island.current.position.y = -1.4 + Math.sin(state.clock.elapsedTime * 0.34) * 0.05 - scrollProgress * 0.45;
  });

  return (
    <group ref={island} position={[1.8, -1.4, -0.4]} rotation={[0.04, -0.2, -0.02]}>
      <mesh receiveShadow castShadow scale={[3.3, 0.8, 2.35]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#1b4d3a" roughness={0.94} flatShading />
      </mesh>
      <mesh position={[0, -0.78, 0]} scale={[2.15, 1.55, 1.45]} rotation={[0, 0.2, Math.PI]}>
        <coneGeometry args={[1, 2.3, 7]} />
        <meshStandardMaterial color="#0a271d" roughness={1} flatShading />
      </mesh>
      <LowPolyTree position={[0.2, 0.4, -0.1]} scale={1.15} />
      <LowPolyTree position={[-1.18, 0.18, 0.3]} scale={0.62} />
      <LowPolyTree position={[1.35, 0.12, -0.42]} scale={0.72} />
      <mesh position={[0.75, 0.56, 0.82]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.22, 2.2]} />
        <meshBasicMaterial color="#67d6d0" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function makeMonogramPoints() {
  const canvas = document.createElement("canvas");
  canvas.width = 420;
  canvas.height = 520;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return new Float32Array();
  context.fillStyle = "#000";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "900 150px sans-serif";
  context.fillText("NVT", canvas.width / 2, canvas.height / 2);
  return sampleCanvas(context, canvas.width, canvas.height, true);
}

function sampleCanvas(context: CanvasRenderingContext2D, width: number, height: number, lightPixels: boolean) {
  const pixels = context.getImageData(0, 0, width, height).data;
  const step = window.innerWidth >= 1280 ? 6 : 8;
  const points: number[] = [];

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const offset = (y * width + x) * 4;
      const luminance = pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722;
      const selected = lightPixels ? luminance > 110 : pixels[offset + 3] > 80 && luminance > 35 && luminance < 230;
      if (selected && seeded(offset) > -0.25) {
        points.push((x / width - 0.5) * 3.1, (0.5 - y / height) * 3.8, seeded(offset + 9) * 0.08);
      }
    }
  }

  return new Float32Array(points);
}

function PortraitCloud({ active, scrollProgress }: { active: boolean; scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const startedAt = useRef<number | null>(null);
  const lastProgress = useRef(-1);
  const basePositions = useRef<Float32Array>(new Float32Array());
  const [positions, setPositions] = useState<Float32Array>(() => new Float32Array());
  const { invalidate } = useThree();

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    const fallback = () => {
      if (cancelled) return;
      const generated = makeMonogramPoints();
      basePositions.current = generated.slice();
      setPositions(generated);
      invalidate();
    };

    image.onload = () => {
      if (cancelled) return;
      const canvas = document.createElement("canvas");
      canvas.width = 420;
      canvas.height = 520;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return fallback();
      const imageRatio = image.width / image.height;
      const canvasRatio = canvas.width / canvas.height;
      const width = imageRatio > canvasRatio ? canvas.height * imageRatio : canvas.width;
      const height = imageRatio > canvasRatio ? canvas.height : canvas.width / imageRatio;
      context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      const generated = sampleCanvas(context, canvas.width, canvas.height, false);
      if (generated.length < 300) return fallback();
      basePositions.current = generated.slice();
      setPositions(generated);
      invalidate();
    };
    image.onerror = fallback;
    image.src = "/portrait.jpg";

    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [invalidate]);

  useEffect(() => invalidate(), [invalidate, scrollProgress]);

  useFrame((state) => {
    if (!active || !pointsRef.current || positions.length === 0) return;
    startedAt.current ??= state.clock.elapsedTime;
    const intro = Math.min(1, (state.clock.elapsedTime - startedAt.current) / 1.8);
    const eased = 1 - Math.pow(1 - intro, 3);
    if (intro >= 1 && Math.abs(lastProgress.current - scrollProgress) < 0.001) return;
    const target = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const base = basePositions.current;

    for (let index = 0; index < target.length; index += 3) {
      const seed = seeded(index);
      const scatter = (1 - eased) * (1.4 + Math.abs(seed)) + scrollProgress * 0.5;
      target[index] = base[index] + seed * scatter;
      target[index + 1] = base[index + 1] + seeded(index + 17) * scatter;
      target[index + 2] = base[index + 2] + seeded(index + 31) * scatter * 1.8;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = -0.1 + scrollProgress * 0.18;
    lastProgress.current = scrollProgress;
    if (intro < 1 || scrollProgress > 0) invalidate();
  });

  if (positions.length === 0) return null;

  return (
    <points ref={pointsRef} position={[1.75, 1.15, 0.8]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffd980" size={0.027} transparent opacity={0.92} sizeAttenuation />
    </points>
  );
}

function Scene({ active, scrollProgress, onReady }: HeroSceneProps) {
  const { invalidate } = useThree();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onReady();
      invalidate();
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [invalidate, onReady]);

  return (
    <>
      <color attach="background" args={["#061b14"]} />
      <fog attach="fog" args={["#061b14", 6, 16]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[-4, 7, 5]} color="#ffd980" intensity={2.6} castShadow />
      <pointLight position={[4, 1, 3]} color="#67d6d0" intensity={7} distance={7} />
      <BackgroundParticles active={active} />
      <FloatingIsland scrollProgress={scrollProgress} />
      <PortraitCloud active={active} scrollProgress={scrollProgress} />
    </>
  );
}

export default function HeroScene(props: HeroSceneProps) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop="demand"
      dpr={[1, 1.25]}
      camera={{ position: [0, 1.1, 7.8], fov: 47 }}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
