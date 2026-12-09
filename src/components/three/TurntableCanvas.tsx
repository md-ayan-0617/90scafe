import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface TurntableMeshProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const TurntableAssembly: React.FC<TurntableMeshProps> = ({ scrollProgress, pointer }) => {
  const rootRef = useRef<THREE.Group>(null);
  const discGroupRef = useRef<THREE.Group>(null);
  const labelRef = useRef<THREE.Mesh>(null);
  const armRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const p = scrollProgress.current;
    if (rootRef.current) {
      // Mouse tilt + gentle base presentation angle
      const targetRotX = 0.42 + pointer.current.y * 0.16;
      const targetRotY = -0.24 + pointer.current.x * 0.25;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.08);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.08);
    }

    if (discGroupRef.current) {
      discGroupRef.current.rotation.y += delta * (0.65 + p * 1.1);
      // Explode / lift disc slightly on scroll
      const targetY = 0.18 + p * 0.24;
      discGroupRef.current.position.y = THREE.MathUtils.lerp(
        discGroupRef.current.position.y,
        targetY,
        0.1
      );
    }

    if (labelRef.current) {
      // Subtle 3D layer separation between vinyl and center label
      const labelTargetY = 0.028 + p * 0.14;
      labelRef.current.position.y = THREE.MathUtils.lerp(
        labelRef.current.position.y,
        labelTargetY,
        0.1
      );
    }

    if (armRef.current) {
      // Lower tonearm onto vinyl as user scrolls
      const targetArmY = 0.22 - p * 0.06;
      const targetArmRotY = 0.36 - p * 0.28;
      armRef.current.position.y = THREE.MathUtils.lerp(armRef.current.position.y, targetArmY, 0.1);
      armRef.current.rotation.y = THREE.MathUtils.lerp(armRef.current.rotation.y, targetArmRotY, 0.1);
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.25, 0]}>
      {/* Walnut Plinth Base */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[4.4, 0.32, 3.4]} />
        <meshStandardMaterial color="#6E4730" roughness={0.55} metalness={0.08} />
      </mesh>

      {/* Matte Black Top Deck Plate */}
      <mesh receiveShadow position={[0, 0.165, 0]}>
        <boxGeometry args={[4.22, 0.02, 3.22]} />
        <meshStandardMaterial color="#161514" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Aluminum Platter */}
      <mesh position={[-0.35, 0.19, 0]}>
        <cylinderGeometry args={[1.38, 1.42, 0.06, 48]} />
        <meshStandardMaterial color="#9E9A90" roughness={0.3} metalness={0.85} />
      </mesh>

      {/* Spinning Vinyl Record + Exploding Center Label */}
      <group ref={discGroupRef} position={[-0.35, 0.24, 0]}>
        {/* Main Black Vinyl Disc */}
        <mesh castShadow>
          <cylinderGeometry args={[1.32, 1.32, 0.035, 64]} />
          <meshStandardMaterial color="#111111" roughness={0.22} metalness={0.45} />
        </mesh>

        {/* Reflective Groove Rings */}
        {[0.68, 0.86, 1.04, 1.18].map((radius) => (
          <mesh key={radius} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.019, 0]}>
            <ringGeometry args={[radius, radius + 0.012, 64]} />
            <meshStandardMaterial color="#2E2C29" roughness={0.18} metalness={0.8} />
          </mesh>
        ))}

        {/* Malgudi Postbox Red Center Label */}
        <mesh ref={labelRef} position={[0, 0.028, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.016, 48]} />
          <meshStandardMaterial color="#D93829" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Cream Inner Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.038, 0]}>
          <ringGeometry args={[0.14, 0.18, 32]} />
          <meshStandardMaterial color="#F2EFE9" roughness={0.5} />
        </mesh>

        {/* Chrome Spindle */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.16, 20]} />
          <meshStandardMaterial color="#E5E1D8" roughness={0.2} metalness={0.95} />
        </mesh>
      </group>

      {/* Tonearm Pillar & S-Arm */}
      <group position={[1.42, 0.22, -0.95]} ref={armRef}>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.2, 0.24, 0.14, 24]} />
          <meshStandardMaterial color="#272624" roughness={0.35} metalness={0.8} />
        </mesh>
        {/* Tonearm Wand */}
        <mesh position={[-0.55, 0.14, 0.65]} rotation={[0.04, -0.68, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.75, 16]} />
          <meshStandardMaterial color="#D4CFC4" roughness={0.2} metalness={0.92} />
        </mesh>
        {/* Cartridge Head */}
        <mesh position={[-1.08, 0.11, 1.34]} rotation={[0, -0.68, 0]}>
          <boxGeometry args={[0.14, 0.08, 0.24]} />
          <meshStandardMaterial color="#D93829" roughness={0.4} metalness={0.3} />
        </mesh>
      </group>

      {/* Retro 90s Cassette Prop on Right Corner */}
      <group position={[1.48, 0.22, 0.92]} rotation={[0, -0.35, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.92, 0.11, 0.58]} />
          <meshStandardMaterial color="#1B1A18" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.058, 0]}>
          <boxGeometry args={[0.78, 0.01, 0.34]} />
          <meshStandardMaterial color="#E59A3C" roughness={0.5} />
        </mesh>
        <mesh position={[-0.18, 0.064, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.015, 20]} />
          <meshStandardMaterial color="#F2EFE9" />
        </mesh>
        <mesh position={[0.18, 0.064, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.015, 20]} />
          <meshStandardMaterial color="#F2EFE9" />
        </mesh>
      </group>
    </group>
  );
};

interface TurntableCanvasProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}

const TurntableCanvas: React.FC<TurntableCanvasProps> = ({ scrollProgress, pointer }) => {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.2, 4.6], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.65} />
      <spotLight
        position={[3, 6, 4]}
        angle={0.45}
        penumbra={0.6}
        intensity={2.4}
        color="#FFE1B0"
        castShadow
      />
      <pointLight position={[-3.5, 2.5, 2]} intensity={1.1} color="#D93829" />
      <Environment preset="studio" />
      <TurntableAssembly scrollProgress={scrollProgress} pointer={pointer} />
      <ContactShadows position={[0, -0.45, 0]} opacity={0.45} scale={9} blur={2.2} />
    </Canvas>
  );
};

export default TurntableCanvas;
