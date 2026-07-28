"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  active: boolean;
  scrollProgress: number;
  onReady: () => void;
};

type Vec3 = [number, number, number];

type BranchPath = {
  points: readonly Vec3[];
  baseRadius: number;
  tipRadius: number;
  color: string;
};

type CanopyMass = {
  position: Vec3;
  scale: Vec3;
  rotation: Vec3;
  color: string;
};

function hash01(index: number) {
  let value = Math.imul(index ^ 0x45d9f3b, 0x45d9f3b);
  value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
  value ^= value >>> 16;
  return (value >>> 0) / 4_294_967_295;
}

const TREE_BRANCHES: readonly BranchPath[] = [
  {
    points: [
      [0, 0, 0],
      [-0.07, 0.78, 0.02],
      [0.07, 1.62, -0.04],
      [-0.03, 2.48, 0.04],
      [0.06, 3.28, -0.02],
      [0.02, 3.95, 0],
    ],
    baseRadius: 0.43,
    tipRadius: 0.1,
    color: "#69452d",
  },
  {
    points: [
      [-0.02, 1.52, 0],
      [-0.56, 2.03, 0.08],
      [-1.18, 2.42, 0.18],
      [-1.82, 2.67, 0.2],
    ],
    baseRadius: 0.19,
    tipRadius: 0.045,
    color: "#563722",
  },
  {
    points: [
      [0.02, 1.78, 0.02],
      [0.56, 2.18, 0.15],
      [1.14, 2.51, 0.25],
      [1.8, 2.72, 0.3],
    ],
    baseRadius: 0.18,
    tipRadius: 0.042,
    color: "#744c31",
  },
  {
    points: [
      [-0.01, 2.18, -0.02],
      [-0.45, 2.72, -0.2],
      [-0.9, 3.18, -0.34],
      [-1.25, 3.53, -0.4],
    ],
    baseRadius: 0.145,
    tipRadius: 0.034,
    color: "#513320",
  },
  {
    points: [
      [0.04, 2.3, 0],
      [0.5, 2.78, -0.12],
      [0.96, 3.22, -0.24],
      [1.34, 3.48, -0.2],
    ],
    baseRadius: 0.14,
    tipRadius: 0.032,
    color: "#70482e",
  },
  {
    points: [
      [-0.03, 1.96, 0.05],
      [-0.15, 2.4, 0.52],
      [-0.3, 2.8, 0.98],
      [-0.42, 3.08, 1.28],
    ],
    baseRadius: 0.13,
    tipRadius: 0.028,
    color: "#60402a",
  },
  {
    points: [
      [0.04, 2.05, -0.05],
      [0.2, 2.52, -0.5],
      [0.4, 2.93, -0.92],
      [0.58, 3.2, -1.18],
    ],
    baseRadius: 0.12,
    tipRadius: 0.026,
    color: "#4b2f1e",
  },
  {
    points: [
      [-0.56, 2.03, 0.08],
      [-0.92, 2.42, 0.52],
      [-1.25, 2.7, 0.82],
    ],
    baseRadius: 0.078,
    tipRadius: 0.02,
    color: "#593824",
  },
  {
    points: [
      [0.57, 2.18, 0.15],
      [0.92, 2.55, 0.56],
      [1.22, 2.82, 0.82],
    ],
    baseRadius: 0.074,
    tipRadius: 0.019,
    color: "#6c452c",
  },
] as const;

const ROOT_PATHS: readonly BranchPath[] = [
  {
    points: [
      [0, 0.18, 0],
      [-0.48, 0.08, 0.15],
      [-1.22, 0.01, 0.34],
    ],
    baseRadius: 0.17,
    tipRadius: 0.024,
    color: "#5a3924",
  },
  {
    points: [
      [0, 0.16, 0],
      [0.52, 0.08, 0.16],
      [1.28, 0.02, 0.42],
    ],
    baseRadius: 0.17,
    tipRadius: 0.024,
    color: "#70472d",
  },
  {
    points: [
      [-0.03, 0.16, 0],
      [-0.38, 0.06, -0.35],
      [-1.05, 0, -0.78],
    ],
    baseRadius: 0.145,
    tipRadius: 0.02,
    color: "#4e311f",
  },
  {
    points: [
      [0.02, 0.16, 0],
      [0.4, 0.06, -0.38],
      [1.12, 0, -0.7],
    ],
    baseRadius: 0.145,
    tipRadius: 0.02,
    color: "#624029",
  },
  {
    points: [
      [0, 0.14, 0],
      [-0.08, 0.05, 0.48],
      [-0.18, 0, 1.12],
    ],
    baseRadius: 0.13,
    tipRadius: 0.018,
    color: "#67432b",
  },
  {
    points: [
      [0, 0.14, 0],
      [0.16, 0.05, -0.48],
      [0.24, 0, -1.08],
    ],
    baseRadius: 0.13,
    tipRadius: 0.018,
    color: "#4b301f",
  },
] as const;

const CANOPY_MASSES: readonly CanopyMass[] = [
  {
    position: [-1.42, 3.32, -0.62],
    scale: [1.18, 0.82, 0.9],
    rotation: [0.08, 0.24, -0.08],
    color: "#123d2d",
  },
  {
    position: [-0.52, 3.9, -0.72],
    scale: [1.12, 0.88, 0.94],
    rotation: [-0.06, -0.2, 0.08],
    color: "#174a35",
  },
  {
    position: [0.48, 4.0, -0.7],
    scale: [1.14, 0.9, 0.96],
    rotation: [0.08, 0.12, -0.05],
    color: "#1b533a",
  },
  {
    position: [1.42, 3.48, -0.56],
    scale: [1.16, 0.84, 0.9],
    rotation: [-0.08, 0.28, 0.08],
    color: "#164832",
  },
  {
    position: [-2.02, 3.02, -0.05],
    scale: [1.08, 0.76, 0.82],
    rotation: [0.02, 0.35, 0.04],
    color: "#1c5b40",
  },
  {
    position: [-1.18, 3.62, 0.02],
    scale: [1.22, 0.9, 0.98],
    rotation: [-0.06, -0.12, -0.04],
    color: "#246a49",
  },
  {
    position: [-0.2, 4.2, 0.02],
    scale: [1.16, 0.94, 0.98],
    rotation: [0.08, 0.2, 0.03],
    color: "#2b7852",
  },
  {
    position: [0.88, 3.9, 0.06],
    scale: [1.24, 0.9, 0.98],
    rotation: [-0.04, -0.2, -0.04],
    color: "#26704d",
  },
  {
    position: [1.82, 3.22, 0.02],
    scale: [1.16, 0.78, 0.86],
    rotation: [0.08, 0.16, 0.06],
    color: "#1e6043",
  },
  {
    position: [-1.68, 2.88, 0.64],
    scale: [1.16, 0.74, 0.86],
    rotation: [-0.04, -0.3, -0.08],
    color: "#2a7651",
  },
  {
    position: [-0.72, 3.28, 0.76],
    scale: [1.28, 0.8, 0.96],
    rotation: [0.06, 0.14, 0.04],
    color: "#35885d",
  },
  {
    position: [0.34, 3.42, 0.78],
    scale: [1.28, 0.82, 0.96],
    rotation: [-0.05, -0.08, -0.03],
    color: "#3e9565",
  },
  {
    position: [1.3, 3.14, 0.68],
    scale: [1.18, 0.76, 0.9],
    rotation: [0.07, 0.24, 0.04],
    color: "#327f58",
  },
  {
    position: [2.08, 2.84, 0.36],
    scale: [0.92, 0.66, 0.74],
    rotation: [-0.04, -0.22, -0.06],
    color: "#286f4e",
  },
] as const;

const SURFACE_DETAILS = [
  {
    position: [-2.7, 0.28, -0.72] as Vec3,
    scale: [0.28, 0.2, 0.32] as Vec3,
    rotation: [0.2, 0.3, 0.1] as Vec3,
    color: "#174b37",
  },
  {
    position: [-2.2, 0.32, 1.08] as Vec3,
    scale: [0.18, 0.28, 0.2] as Vec3,
    rotation: [0.1, 0.7, 0] as Vec3,
    color: "#2d7652",
  },
  {
    position: [-1.32, 0.3, -1.52] as Vec3,
    scale: [0.2, 0.16, 0.26] as Vec3,
    rotation: [0.2, 0.1, 0.3] as Vec3,
    color: "#1f6346",
  },
  {
    position: [1.7, 0.29, -1.18] as Vec3,
    scale: [0.32, 0.22, 0.26] as Vec3,
    rotation: [0.1, 0.8, 0.2] as Vec3,
    color: "#174b37",
  },
  {
    position: [2.54, 0.3, 0.72] as Vec3,
    scale: [0.24, 0.18, 0.3] as Vec3,
    rotation: [0.2, 0.4, 0.15] as Vec3,
    color: "#276e4d",
  },
  {
    position: [2.9, 0.28, -0.4] as Vec3,
    scale: [0.16, 0.22, 0.18] as Vec3,
    rotation: [0.1, 0.2, 0] as Vec3,
    color: "#1b573e",
  },
  {
    position: [0.95, 0.3, 1.74] as Vec3,
    scale: [0.22, 0.16, 0.28] as Vec3,
    rotation: [0.2, 0.6, 0.12] as Vec3,
    color: "#2b7751",
  },
] as const;

const GRASS_TUFTS = [
  [-2.72, 0.42, 0.35],
  [-2.34, 0.42, -1.1],
  [-1.76, 0.42, 1.42],
  [-0.84, 0.42, -1.76],
  [0.78, 0.42, -1.68],
  [1.54, 0.42, 1.52],
  [2.36, 0.42, -0.78],
  [2.72, 0.42, 0.44],
] satisfies readonly Vec3[];

const ISLAND_RING = [
  [-3.55, -0.35],
  [-3.18, -1.3],
  [-2.38, -2.05],
  [-1.2, -2.42],
  [0.12, -2.52],
  [1.45, -2.34],
  [2.58, -1.82],
  [3.38, -0.92],
  [3.62, 0.05],
  [3.18, 1.18],
  [2.18, 1.96],
  [0.92, 2.34],
  [-0.45, 2.28],
  [-1.8, 1.92],
  [-2.88, 1.12],
] as const;

const TOP_COLORS = [
  "#2a7650",
  "#34865a",
  "#409665",
  "#4ba36e",
  "#398d60",
  "#2d7c54",
] as const;

const CLIFF_COLORS = [
  "#245e48",
  "#1c4f3c",
  "#164334",
  "#10372b",
  "#0c3025",
] as const;

function TaperedBranch({
  path,
  radialSegments = 6,
}: {
  path: BranchPath;
  radialSegments?: number;
}) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      path.points.map((point) => new THREE.Vector3(...point)),
    );
    const tubularSegments = Math.max(8, (path.points.length - 1) * 7);
    const branchGeometry = new THREE.TubeGeometry(
      curve,
      tubularSegments,
      1,
      radialSegments,
      false,
    );
    const positions = branchGeometry.getAttribute("position");
    const center = new THREE.Vector3();

    for (let ring = 0; ring <= tubularSegments; ring += 1) {
      const progress = ring / tubularSegments;
      const radius = THREE.MathUtils.lerp(
        path.baseRadius,
        path.tipRadius,
        Math.pow(progress, 0.84),
      );
      curve.getPointAt(progress, center);

      for (let side = 0; side <= radialSegments; side += 1) {
        const vertex = ring * (radialSegments + 1) + side;
        positions.setXYZ(
          vertex,
          center.x + (positions.getX(vertex) - center.x) * radius,
          center.y + (positions.getY(vertex) - center.y) * radius,
          center.z + (positions.getZ(vertex) - center.z) * radius,
        );
      }
    }

    positions.needsUpdate = true;
    branchGeometry.computeVertexNormals();
    return branchGeometry;
  }, [path, radialSegments]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        color={path.color}
        roughness={0.94}
        metalness={0}
        flatShading
      />
    </mesh>
  );
}

function Canopy({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null);
  const masses = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => {
    const source = new THREE.IcosahedronGeometry(1, 1);
    const faceted = source.index ? source.toNonIndexed() : source;
    const positions = faceted.getAttribute("position");
    const colors = new Float32Array(positions.count * 3);
    const shades = [0.72, 0.86, 1, 0.8, 0.92, 0.76] as const;

    for (let vertex = 0; vertex < positions.count; vertex += 3) {
      const shade = shades[(vertex / 3) % shades.length];
      for (let corner = 0; corner < 3; corner += 1) {
        const offset = (vertex + corner) * 3;
        colors[offset] = shade;
        colors[offset + 1] = shade;
        colors[offset + 2] = shade;
      }
    }
    faceted.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return faceted;
  }, []);

  useLayoutEffect(() => {
    const mesh = masses.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();

    CANOPY_MASSES.forEach((mass, index) => {
      dummy.position.set(...mass.position);
      dummy.rotation.set(...mass.rotation);
      dummy.scale.set(...mass.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, new THREE.Color(mass.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  useFrame((state) => {
    if (!active || !group.current) return;
    const time = state.clock.elapsedTime;
    group.current.rotation.z = Math.sin(time * 0.42) * 0.008;
    group.current.rotation.x = Math.sin(time * 0.31 + 0.8) * 0.005;
    group.current.position.x = Math.sin(time * 0.36) * 0.012;
  });

  return (
    <group ref={group}>
      <instancedMesh
        ref={masses}
        geometry={geometry}
        args={[undefined, undefined, CANOPY_MASSES.length]}
        castShadow
      >
        <meshBasicMaterial color="#ffffff" vertexColors />
      </instancedMesh>

      {CANOPY_MASSES.filter((_, index) => [6, 10, 11, 12].includes(index)).map(
        (mass, index) => (
          <mesh
            key={`wire-${index}`}
            position={mass.position}
            scale={mass.scale}
            rotation={mass.rotation}
            renderOrder={4}
          >
            <icosahedronGeometry args={[1.012, 1]} />
            <meshBasicMaterial
              color="#95d5b2"
              wireframe
              transparent
              opacity={0.07}
              depthWrite={false}
            />
          </mesh>
        ),
      )}
      <CanopyNetwork />
    </group>
  );
}

function CanopyNetwork() {
  const nodes = useMemo(
    () =>
      new Float32Array([
        -1.82, 3.15, 1.37, -1.18, 3.72, 1.42, -0.48, 3.28, 1.52, -0.12, 4.18,
        1.12, 0.45, 3.48, 1.5, 0.9, 3.88, 1.28, 1.34, 3.18, 1.4, 1.92, 2.92,
        1.1, -0.88, 2.92, 1.45, 0.12, 2.96, 1.54, 0.92, 2.86, 1.46,
      ]),
    [],
  );
  const links = useMemo(() => {
    const pairs = [
      [0, 1],
      [0, 8],
      [1, 2],
      [1, 3],
      [2, 3],
      [2, 4],
      [2, 8],
      [3, 5],
      [4, 5],
      [4, 9],
      [5, 6],
      [6, 7],
      [6, 10],
      [8, 9],
      [9, 10],
      [10, 7],
    ];
    const values: number[] = [];
    pairs.forEach(([start, end]) => {
      values.push(
        nodes[start * 3],
        nodes[start * 3 + 1],
        nodes[start * 3 + 2],
        nodes[end * 3],
        nodes[end * 3 + 1],
        nodes[end * 3 + 2],
      );
    });
    return new Float32Array(values);
  }, [nodes]);

  return (
    <>
      <lineSegments renderOrder={5}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ffd980"
          transparent
          opacity={0.24}
          depthTest={false}
          depthWrite={false}
        />
      </lineSegments>
      <points renderOrder={6}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ffd980"
          size={0.07}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthTest={false}
          depthWrite={false}
        />
      </points>
    </>
  );
}

function HeroTree({ active }: { active: boolean }) {
  return (
    <group position={[2.25, 0.2, 0]}>
      {ROOT_PATHS.map((path, index) => (
        <TaperedBranch key={`root-${index}`} path={path} radialSegments={5} />
      ))}
      {TREE_BRANCHES.map((path, index) => (
        <TaperedBranch key={`branch-${index}`} path={path} />
      ))}
      <Canopy active={active} />
    </group>
  );
}

function createIslandGeometry() {
  const positions: number[] = [];
  const colors: number[] = [];
  const color = new THREE.Color();

  const addTriangle = (first: Vec3, second: Vec3, third: Vec3, hex: string) => {
    positions.push(...first, ...second, ...third);
    color.set(hex);
    for (let vertex = 0; vertex < 3; vertex += 1) {
      colors.push(color.r, color.g, color.b);
    }
  };

  const top = ISLAND_RING.map(
    ([x, z], index) => [x, 0.18 + ((index % 4) - 1.5) * 0.025, z] as Vec3,
  );
  const shoulder = ISLAND_RING.map(
    ([x, z], index) => [x * 0.89, -0.58 - (index % 3) * 0.05, z * 0.89] as Vec3,
  );
  const bottom = ISLAND_RING.map(
    ([x, z], index) =>
      [
        x * (0.22 + (index % 4) * 0.025),
        -2.28 - (index % 5) * 0.13,
        z * (0.22 + ((index + 2) % 4) * 0.025),
      ] as Vec3,
  );

  for (let index = 0; index < ISLAND_RING.length; index += 1) {
    const next = (index + 1) % ISLAND_RING.length;
    addTriangle(
      [0, 0.28, 0],
      top[next],
      top[index],
      TOP_COLORS[index % TOP_COLORS.length],
    );
    addTriangle(
      top[index],
      top[next],
      shoulder[index],
      CLIFF_COLORS[index % CLIFF_COLORS.length],
    );
    addTriangle(
      top[next],
      shoulder[next],
      shoulder[index],
      CLIFF_COLORS[(index + 1) % CLIFF_COLORS.length],
    );
    addTriangle(
      shoulder[index],
      shoulder[next],
      bottom[index],
      CLIFF_COLORS[(index + 2) % CLIFF_COLORS.length],
    );
    addTriangle(
      shoulder[next],
      bottom[next],
      bottom[index],
      CLIFF_COLORS[(index + 3) % CLIFF_COLORS.length],
    );
    addTriangle(
      bottom[index],
      bottom[next],
      [0.08, -2.86, -0.05],
      CLIFF_COLORS[(index + 4) % CLIFF_COLORS.length],
    );
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function TerrainNetwork() {
  const nodes = useMemo(
    () =>
      new Float32Array([
        -2.72, 0.39, 0.22, -2.02, 0.4, -0.72, -1.38, 0.4, 0.48, -0.65, 0.42,
        -1.2, 0.05, 0.43, 0.32, 0.76, 0.41, -0.7, 1.48, 0.4, 0.66, 2.2, 0.39,
        -0.3, 2.76, 0.38, 0.56, -1.62, 0.4, 1.32, 0.12, 0.41, 1.52, 1.76, 0.4,
        1.34,
      ]),
    [],
  );
  const links = useMemo(() => {
    const pairs = [
      [0, 1],
      [0, 9],
      [1, 2],
      [1, 3],
      [2, 4],
      [2, 9],
      [3, 4],
      [4, 5],
      [4, 6],
      [4, 10],
      [5, 6],
      [5, 7],
      [6, 7],
      [6, 11],
      [7, 8],
      [9, 10],
      [10, 11],
      [11, 8],
    ];
    const values: number[] = [];
    pairs.forEach(([start, end]) => {
      values.push(
        nodes[start * 3],
        nodes[start * 3 + 1],
        nodes[start * 3 + 2],
        nodes[end * 3],
        nodes[end * 3 + 1],
        nodes[end * 3 + 2],
      );
    });
    return new Float32Array(values);
  }, [nodes]);

  return (
    <>
      <lineSegments renderOrder={3}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[links, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#f2b84b"
          transparent
          opacity={0.36}
          depthWrite={false}
        />
      </lineSegments>
      <points renderOrder={4}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#ffd980"
          size={0.055}
          transparent
          opacity={0.92}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

function SurfaceDetails() {
  const rocks = useRef<THREE.InstancedMesh>(null);
  const grass = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    SURFACE_DETAILS.forEach((detail, index) => {
      dummy.position.set(...detail.position);
      dummy.rotation.set(...detail.rotation);
      dummy.scale.set(...detail.scale);
      dummy.updateMatrix();
      rocks.current?.setMatrixAt(index, dummy.matrix);
      rocks.current?.setColorAt(index, new THREE.Color(detail.color));
    });
    if (rocks.current) {
      rocks.current.instanceMatrix.needsUpdate = true;
      if (rocks.current.instanceColor) {
        rocks.current.instanceColor.needsUpdate = true;
      }
    }

    GRASS_TUFTS.forEach((position, index) => {
      const scale = 0.09 + (index % 3) * 0.025;
      dummy.position.set(...position);
      dummy.rotation.set(0, index * 0.54, 0);
      dummy.scale.set(scale, scale * 2.3, scale);
      dummy.updateMatrix();
      grass.current?.setMatrixAt(index, dummy.matrix);
      grass.current?.setColorAt(
        index,
        new THREE.Color(index % 2 === 0 ? "#58ae78" : "#3f9565"),
      );
    });
    if (grass.current) {
      grass.current.instanceMatrix.needsUpdate = true;
      if (grass.current.instanceColor) {
        grass.current.instanceColor.needsUpdate = true;
      }
    }
  }, []);

  return (
    <>
      <instancedMesh
        ref={rocks}
        args={[undefined, undefined, SURFACE_DETAILS.length]}
      >
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          vertexColors
          roughness={0.95}
          flatShading
        />
      </instancedMesh>
      <instancedMesh
        ref={grass}
        args={[undefined, undefined, GRASS_TUFTS.length]}
      >
        <coneGeometry args={[1, 2, 5]} />
        <meshStandardMaterial
          color="#ffffff"
          vertexColors
          roughness={0.88}
          flatShading
        />
      </instancedMesh>
    </>
  );
}

function FloatingTerrain({ active }: { active: boolean }) {
  const geometry = useMemo(createIslandGeometry, []);

  return (
    <group>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#061d16"
          emissiveIntensity={0.1}
          vertexColors
          flatShading
          roughness={0.92}
          metalness={0}
          side={THREE.DoubleSide}
        />
      </mesh>
      <TerrainNetwork />
      <SurfaceDetails />
      <HeroTree active={active} />
    </group>
  );
}

function CloudSea() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const clouds = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => ({
        position: [
          -6.5 + index * 1.95,
          -3.9 - (index % 3) * 0.18,
          -2.8 + (hash01(index + 20) - 0.5) * 4,
        ] as Vec3,
        scale: [
          2.2 + hash01(index + 40) * 1.2,
          0.42 + hash01(index + 60) * 0.16,
          1.2 + hash01(index + 80) * 0.7,
        ] as Vec3,
      })),
    [],
  );

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    clouds.forEach((cloud, index) => {
      dummy.position.set(...cloud.position);
      dummy.scale.set(...cloud.scale);
      dummy.rotation.set(0, index * 0.3, 0);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [clouds]);

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, clouds.length]}
      renderOrder={-1}
    >
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#123c2c"
        roughness={1}
        flatShading
        transparent
        opacity={0.42}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

function Motes({
  count,
  color,
  size,
  spread,
}: {
  count: number;
  color: string;
  size: number;
  spread: Vec3;
}) {
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      values[index * 3] = (hash01(index + 11) - 0.5) * spread[0];
      values[index * 3 + 1] = (hash01(index + 173) - 0.5) * spread[1];
      values[index * 3 + 2] = (hash01(index + 359) - 0.5) * spread[2];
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
        opacity={0.68}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingWorld({
  active,
  scrollProgress,
}: {
  active: boolean;
  scrollProgress: number;
}) {
  const world = useRef<THREE.Group>(null);
  const atmosphere = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useEffect(() => invalidate(), [active, invalidate, scrollProgress]);

  useFrame((state) => {
    if (!world.current) return;
    const time = state.clock.elapsedTime;
    const eased = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);

    world.current.position.set(
      4.3 + eased * 0.2,
      -0.92 + Math.sin(time * 0.34) * 0.07 - eased * 1.45,
      -0.3,
    );
    world.current.rotation.y =
      -0.17 + Math.sin(time * 0.16) * 0.035 + eased * 0.28;
    world.current.rotation.z = -0.015 + eased * 0.045;
    world.current.scale.setScalar(0.87 - eased * 0.09);

    if (atmosphere.current) {
      atmosphere.current.rotation.y = time * 0.018;
      atmosphere.current.position.y = eased * -0.7;
    }
    if (active) invalidate();
  });

  return (
    <>
      <group ref={world}>
        <FloatingTerrain active={active} />
      </group>
      <group ref={atmosphere} position={[2.4, 0.4, -1]}>
        <Motes count={118} color="#95d5b2" size={0.028} spread={[12, 8, 5]} />
        <Motes count={42} color="#ffd980" size={0.042} spread={[7, 5.5, 3.5]} />
      </group>
    </>
  );
}

function Rig({ scrollProgress }: { scrollProgress: number }) {
  const { camera, invalidate } = useThree();

  useEffect(() => invalidate(), [invalidate, scrollProgress]);

  useFrame(() => {
    const eased = scrollProgress * scrollProgress * (3 - 2 * scrollProgress);
    camera.position.set(0, 0.65 + eased * 0.55, 11.8 - eased * 0.6);
    camera.lookAt(2.2, -0.2 - eased * 0.75, 0);
  });

  return null;
}

function Scene({ active, scrollProgress, onReady }: HeroSceneProps) {
  const { invalidate } = useThree();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      onReady();
      invalidate();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [invalidate, onReady]);

  return (
    <>
      <color attach="background" args={["#041b14"]} />
      <fog attach="fog" args={["#041b14", 12.5, 25]} />
      <ambientLight intensity={0.58} />
      <hemisphereLight args={["#b9ebce", "#03150f", 0.98]} />
      <directionalLight
        position={[-4.5, 8, 5.5]}
        color="#ffe5a6"
        intensity={2.45}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={0.0001}
        shadow-normalBias={0.035}
      />
      <pointLight
        position={[6.2, 1.8, 4]}
        color="#67d6d0"
        intensity={6.2}
        distance={11}
      />
      <pointLight
        position={[3.2, 5.2, 3.4]}
        color="#f2b84b"
        intensity={5.2}
        distance={10}
      />
      <CloudSea />
      <FloatingWorld active={active} scrollProgress={scrollProgress} />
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
      shadows
      camera={{ position: [0, 0.65, 11.8], fov: 45 }}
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
