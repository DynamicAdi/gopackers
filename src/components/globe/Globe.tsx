import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";
import { feature } from "topojson-client";
import worldTopo from "world-atlas/countries-110m.json";
import { destinations, type Destination } from "@/data/destinations";

const RADIUS = 2;

function toVec(lat: number, lon: number, r = RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Dots() {
  const positions = useMemo(() => {
    const pts: number[] = [];
    const count = 2600;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push(
        Math.cos(theta) * radius * RADIUS,
        y * RADIUS,
        Math.sin(theta) * radius * RADIUS,
      );
    }
    return new Float32Array(pts);
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.016} color="#6f6862" transparent opacity={0.6} />
    </points>
  );
}

/** Country outlines drawn on the sphere from a 110m topojson world atlas. */
function Countries() {
  const geometry = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const geo = feature(worldTopo as any, (worldTopo as any).objects.countries) as any;
    const positions: number[] = [];
    const addRing = (ring: number[][]) => {
      for (let i = 0; i < ring.length - 1; i++) {
        const a = ring[i]!;
        const b = ring[i + 1]!;
        const va = toVec(a[1]!, a[0]!, RADIUS * 1.003);
        const vb = toVec(b[1]!, b[0]!, RADIUS * 1.003);
        positions.push(va.x, va.y, va.z, vb.x, vb.y, vb.z);
      }
    };
    for (const f of geo.features) {
      const g = f.geometry;
      if (!g) continue;
      if (g.type === "Polygon") g.coordinates.forEach(addRing);
      else if (g.type === "MultiPolygon")
        g.coordinates.forEach((poly: number[][][]) => poly.forEach(addRing));
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return bg;
  }, []);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#d9cfc4" transparent opacity={0.55} />
    </lineSegments>
  );
}

function Route({ a, b }: { a: THREE.Vector3; b: THREE.Vector3 }) {
  const points = useMemo(() => {
    const mid = a.clone().add(b).multiplyScalar(0.5).setLength(RADIUS * 1.35);
    return new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(48);
  }, [a, b]);
  return <Line points={points} color="#c2703c" lineWidth={1} transparent opacity={0.5} />;
}

function Marker({
  d,
  selected,
  onSelect,
}: {
  d: Destination;
  selected: boolean;
  onSelect: (d: Destination) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => toVec(d.lat, d.lon, RADIUS * 1.01), [d]);
  useFrame((state) => {
    if (!ref.current) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 2 + d.lat) * 0.15;
    ref.current.scale.setScalar(selected ? pulse * 1.8 : pulse);
  });
  return (
    <mesh
      ref={ref}
      position={pos}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(d);
      }}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <sphereGeometry args={[0.035, 16, 16]} />
      <meshBasicMaterial color={selected ? "#e8a15c" : "#c2703c"} />
    </mesh>
  );
}

function Scene({
  selected,
  onSelect,
}: {
  selected: Destination;
  onSelect: (d: Destination) => void;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.06;
  });

  const routes = useMemo(() => {
    const pairs: Array<[THREE.Vector3, THREE.Vector3]> = [];
    for (let i = 0; i < destinations.length - 1; i++) {
      const a = destinations[i]!;
      const b = destinations[i + 1]!;
      pairs.push([toVec(a.lat, a.lon), toVec(b.lat, b.lon)]);
    }
    return pairs;
  }, []);

  return (
    <group ref={group} rotation={[0.25, -1.4, 0.1]}>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 48, 48]} />
        <meshBasicMaterial color="#1a1714" />
      </mesh>
      <Dots />
      <Countries />
      {routes.map(([a, b], i) => (
        <Route key={i} a={a} b={b} />
      ))}
      {destinations.map((d) => (
        <Marker key={d.id} d={d} selected={selected.id === d.id} onSelect={onSelect} />
      ))}
    </group>
  );
}

export default function Globe({
  selected,
  onSelect,
}: {
  selected: Destination;
  onSelect: (d: Destination) => void;
}) {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 38 }} dpr={[1, 1.75]}>
      <Scene selected={selected} onSelect={onSelect} />
      <OrbitControls
        enablePan={false}
        // enableZoom
        enableZoom={false}
        // zoomSpeed={0.2}
        minDistance={5.6}
        maxDistance={8.5}
        rotateSpeed={0.4}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}