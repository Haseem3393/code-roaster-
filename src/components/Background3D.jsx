import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

const PARTICLE_COUNT = 800;

// Generate particle data outside of React render
function generateParticles() {
  const pos = new Float32Array(PARTICLE_COUNT * 3);
  const sz = new Float32Array(PARTICLE_COUNT);
  // Use a seeded pseudo-random approach with a fixed seed
  let seed = 12345;
  const seededRandom = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    pos[i * 3] = (seededRandom() - 0.5) * 20;
    pos[i * 3 + 1] = (seededRandom() - 0.5) * 20;
    pos[i * 3 + 2] = (seededRandom() - 0.5) * 15;
    sz[i] = seededRandom() * 2 + 0.5;
  }
  return [pos, sz];
}

function generateOrbs() {
  let seed = 54321;
  const seededRandom = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  return Array.from({ length: 5 }, (_, i) => ({
    position: [
      (seededRandom() - 0.5) * 10,
      (seededRandom() - 0.5) * 6,
      (seededRandom() - 0.5) * 8,
    ],
    speed: 0.3 + seededRandom() * 0.5,
    offset: i * 1.5,
  }));
}

// Pre-generate data as module-level constants (runs once at import time)
const [PARTICLE_POSITIONS, PARTICLE_SIZES] = generateParticles();
const ORBS = generateOrbs();

function Particles() {
  const mesh = useRef();

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={PARTICLE_POSITIONS}
          count={PARTICLE_COUNT}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={PARTICLE_SIZES}
          count={PARTICLE_COUNT}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#f97316"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingGrid() {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = -Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    ref.current.position.y = -3 + Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
  });

  return (
    <gridHelper
      ref={ref}
      args={[30, 30, "#27272a", "#1e1e22"]}
      position={[0, -3, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    />
  );
}

function GlowOrbs() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const orb = ORBS[i];
      child.position.y =
        orb.position[1] + Math.sin(state.clock.elapsedTime * orb.speed + orb.offset) * 1.5;
      child.position.x =
        orb.position[0] + Math.cos(state.clock.elapsedTime * orb.speed * 0.5 + orb.offset) * 0.8;
    });
  });

  return (
    <group ref={group}>
      {ORBS.map((orb, i) => (
        <mesh key={i} position={orb.position}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial color="#f97316" transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  );
}

export default function Background3D() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <Particles />
        <FloatingGrid />
        <GlowOrbs />
      </Canvas>
    </div>
  );
}
