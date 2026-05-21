import { Icosahedron, Torus } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function WireShapes() {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.x += delta * 0.12;
    group.current.rotation.y += delta * 0.18;
  });

  const matProps = useMemo(
    () => ({
      color: "#00FFB2",
      emissive: "#00FFB2",
      emissiveIntensity: 0.35,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    }),
    [],
  );

  return (
    <group ref={group}>
      <Icosahedron args={[1.35, 0]} position={[-1.2, 0.2, 0]}>
        <meshStandardMaterial {...matProps} />
      </Icosahedron>
      <Torus args={[0.95, 0.28, 12, 48]} position={[1.4, -0.15, -0.4]}>
        <meshStandardMaterial {...matProps} color="#FF2D78" emissive="#FF2D78" />
      </Torus>
      <Icosahedron args={[0.55, 0]} position={[0.2, 1.1, 0.6]}>
        <meshStandardMaterial {...matProps} color="#7B5EA7" emissive="#7B5EA7" />
      </Icosahedron>
    </group>
  );
}

export function HeroSceneCanvas({ liteMode = false }: { liteMode?: boolean }) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={liteMode ? [1, 1.2] : [1, 1.75]}
      gl={{ alpha: true, antialias: !liteMode, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[6, 6, 6]} intensity={1.15} color="#00FFB2" />
      <pointLight position={[-6, -4, -2]} intensity={0.75} color="#FF2D78" />
      <WireShapes />
      <mesh scale={3.4} position={[0, 0, -3.6]}>
        <sphereGeometry args={[1, liteMode ? 18 : 28, liteMode ? 18 : 28]} />
        <meshBasicMaterial color="#050A0E" transparent opacity={0.35} depthWrite={false} />
      </mesh>
    </Canvas>
  );
}
