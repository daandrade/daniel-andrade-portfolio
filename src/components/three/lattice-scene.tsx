"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type NodePoint = { position: THREE.Vector3; layer: number };

function buildLattice() {
  const nodes: NodePoint[] = [];
  const layers = [
    { y: 1.35, count: 5, radius: 1.55 },
    { y: 0.15, count: 7, radius: 2.05 },
    { y: -1.2, count: 5, radius: 1.45 },
  ];

  layers.forEach((layer, layerIndex) => {
    for (let i = 0; i < layer.count; i += 1) {
      const angle = (i / layer.count) * Math.PI * 2 + layerIndex * 0.35;
      nodes.push({
        position: new THREE.Vector3(
          Math.cos(angle) * layer.radius,
          layer.y,
          Math.sin(angle) * layer.radius * 0.72,
        ),
        layer: layerIndex,
      });
    }
  });

  nodes.push({ position: new THREE.Vector3(0, 0.1, 0), layer: 1 });

  const edges: Array<[number, number]> = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      const distance = nodes[i].position.distanceTo(nodes[j].position);
      if (distance < 2.15) edges.push([i, j]);
    }
  }

  return { nodes, edges };
}

function Lattice({ reduceMotion }: { reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const { nodes, edges } = useMemo(() => buildLattice(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pointer = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  const lineGeometry = useMemo(() => {
    const positions = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], index) => {
      positions.set(nodes[a].position.toArray(), index * 6);
      positions.set(nodes[b].position.toArray(), index * 6 + 3);
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [edges, nodes]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      scroll.current = Math.min(window.scrollY / window.innerHeight, 1.4);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    if (!reduceMotion) {
      group.current.rotation.y = t * 0.12 + pointer.current.x * 0.25;
      group.current.rotation.x = pointer.current.y * 0.12 + scroll.current * 0.35;
      group.current.position.y = Math.sin(t * 0.6) * 0.05 - scroll.current * 0.2;
    }

    if (!pulses.current || reduceMotion) return;
    edges.forEach(([a, b], index) => {
      const start = nodes[a].position;
      const end = nodes[b].position;
      const travel = (t * 0.35 + index * 0.13) % 1;
      dummy.position.lerpVectors(start, end, travel);
      dummy.scale.setScalar(0.045);
      dummy.updateMatrix();
      pulses.current?.setMatrixAt(index, dummy.matrix);
    });
    pulses.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} scale={1.08}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#3978FF" transparent opacity={0.45} />
      </lineSegments>
      {nodes.map((node, index) => (
        <mesh key={index} position={node.position}>
          <octahedronGeometry args={[index === nodes.length - 1 ? 0.28 : 0.16, 0]} />
          <meshStandardMaterial
            color={index === nodes.length - 1 ? "#57E5FF" : "#F4F7FA"}
            emissive={index === nodes.length - 1 ? "#57E5FF" : "#3978FF"}
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.4}
          />
        </mesh>
      ))}
      <instancedMesh ref={pulses} args={[undefined, undefined, edges.length]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshBasicMaterial color="#57E5FF" />
      </instancedMesh>
    </group>
  );
}

export function LatticeScene({ reduceMotion }: { reduceMotion: boolean }) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.05,
    });
    observer.observe(node);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.1, 5.6], fov: 40 }}
        frameloop={visible && !reduceMotion ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 3]} intensity={1.4} color="#dbe7ff" />
        <pointLight position={[-3, -2, 2]} intensity={8} color="#3978FF" />
        <Lattice reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
