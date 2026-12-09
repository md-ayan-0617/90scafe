import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { TurntableTrack } from '../../data/cafeData';

function createWoodTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6E4730';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.08) * 14 + Math.cos(y * 0.025) * 20;
    const tone = (y * 13) % 28;
    ctx.strokeStyle = tone < 12 ? 'rgba(38, 20, 10, 0.28)' : 'rgba(145, 98, 66, 0.16)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + wave * 0.3, 340, y - wave * 0.3, 512, y);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(canvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createVinylGrooveTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let r = 185; r < 496; r += 2.2) {
    const band = Math.sin(r * 0.16) * 22 + ((r % 36 < 4) ? -32 : 0);
    const v = Math.max(40, Math.min(220, Math.round(135 + band)));
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cx, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createStrobeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#D4D4D8';
  ctx.fillRect(0, 0, 512, 32);

  ctx.fillStyle = '#27272A';
  for (let x = 0; x < 512; x += 12) {
    ctx.fillRect(x, 6, 5, 6);
    ctx.fillRect(x + 3, 18, 4, 7);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(4, 1);
  return tex;
}

function createCenterLabelTexture(track: TurntableTrack, rpm: 33 | 45): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;

  // Malgudi Postbox Red background
  ctx.fillStyle = '#D93829';
  ctx.fillRect(0, 0, size, size);

  // Cream concentric rings
  ctx.strokeStyle = '#F2EFE9';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cx, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.arc(cx, cx, 210, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Cream center band
  ctx.fillStyle = '#F2EFE9';
  ctx.fillRect(36, 212, 440, 88);

  // Brand top arc text
  ctx.fillStyle = '#F2EFE9';
  ctx.font = 'bold 24px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText("THE 90'S CAFE • SIDE A", cx, 118);

  ctx.font = 'bold 17px "Space Mono", monospace';
  ctx.fillStyle = '#FFE4A0';
  ctx.fillText('BHILAI • 100% PURE VEG', cx, 152);

  // Track title inside cream band
  ctx.fillStyle = '#141414';
  ctx.font = 'bold 18px "Space Mono", monospace';
  ctx.fillText(`${track.shortNo} • ${rpm === 33 ? '33⅓' : '45'} RPM`, cx, 244);
  ctx.font = 'bold 21px sans-serif';
  ctx.fillText(track.title, cx, 276);

  // Bottom tracklist lines
  ctx.fillStyle = '#F2EFE9';
  ctx.font = '15px "Space Mono", monospace';
  ctx.fillText('01 MALGUDI  •  02 CHAI  •  03 UNPLUGGED', cx, 355);
  ctx.fillStyle = '#FFE4A0';
  ctx.font = 'bold 14px "Space Mono", monospace';
  ctx.fillText('ANALOG STEREO PRESSING', cx, 392);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

interface TurntableMeshProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  plinthFinish: 'walnut' | 'black';
  rpm: 33 | 45;
  activeTrack: TurntableTrack;
}

const TurntableAssembly: React.FC<TurntableMeshProps> = ({
  scrollProgress,
  pointer,
  plinthFinish,
  rpm,
  activeTrack,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const platterGroupRef = useRef<THREE.Group>(null);
  const discGroupRef = useRef<THREE.Group>(null);
  const labelRef = useRef<THREE.Mesh>(null);
  const armAssemblyRef = useRef<THREE.Group>(null);
  const armDropRef = useRef<THREE.Group>(null);
  const cassetteGroupRef = useRef<THREE.Group>(null);
  const reelLeftRef = useRef<THREE.Mesh>(null);
  const reelRightRef = useRef<THREE.Mesh>(null);

  const woodTex = useMemo(() => createWoodTextures(), []);
  const grooveTex = useMemo(() => createVinylGrooveTexture(), []);
  const strobeTex = useMemo(() => createStrobeTexture(), []);

  const labelTex = useMemo(
    () => createCenterLabelTexture(activeTrack, rpm),
    [activeTrack, rpm]
  );

  // S-shaped curved brushed chrome tonearm geometry
  const sArmGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -0.26), // Rear counterweight tail
      new THREE.Vector3(0, 0.01, 0), // Gimbal pivot center
      new THREE.Vector3(-0.08, 0.02, 0.48), // Outward S curve
      new THREE.Vector3(-0.34, 0.01, 0.98), // Inward S curve
      new THREE.Vector3(-0.56, -0.01, 1.38), // Headshell collar
    ]);
    return new THREE.TubeGeometry(curve, 36, 0.026, 16, false);
  }, []);

  useEffect(() => {
    return () => {
      woodTex.map.dispose();
      woodTex.bumpMap.dispose();
      grooveTex.dispose();
      strobeTex.dispose();
      sArmGeometry.dispose();
    };
  }, [woodTex, grooveTex, strobeTex, sArmGeometry]);

  useEffect(() => {
    return () => {
      labelTex.dispose();
    };
  }, [labelTex]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = scrollProgress.current;
    const speedFactor = rpm === 45 ? 1.55 : 0.95;

    if (rootRef.current) {
      const targetRotX = 0.4 + pointer.current.y * 0.16;
      const targetRotY = -0.22 + pointer.current.x * 0.28;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 0.08);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 0.08);
    }

    if (platterGroupRef.current) {
      platterGroupRef.current.rotation.y -= delta * speedFactor * (0.7 + p * 0.6);
    }

    if (discGroupRef.current) {
      discGroupRef.current.rotation.y -= delta * speedFactor * (0.7 + p * 0.6);
      // Scroll elevates the vinyl slightly for layered 3D inspection
      const targetY = 0.25 + Math.max(0, p - 0.45) * 0.28;
      discGroupRef.current.position.y = THREE.MathUtils.lerp(
        discGroupRef.current.position.y,
        targetY,
        0.1
      );
    }

    if (labelRef.current) {
      const labelTargetY = 0.021 + Math.max(0, p - 0.5) * 0.14;
      labelRef.current.position.y = THREE.MathUtils.lerp(
        labelRef.current.position.y,
        labelTargetY,
        0.1
      );
    }

    // Scroll-driven S-Arm swing inward + needle drop onto outer groove
    if (armAssemblyRef.current && armDropRef.current) {
      const engage = THREE.MathUtils.clamp(p * 1.45, 0, 1);
      const targetSwingY = THREE.MathUtils.lerp(0.42, -0.06, engage);
      const targetDropX = THREE.MathUtils.lerp(-0.09, 0.015, engage);
      armAssemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        armAssemblyRef.current.rotation.y,
        targetSwingY,
        0.1
      );
      armDropRef.current.rotation.x = THREE.MathUtils.lerp(
        armDropRef.current.rotation.x,
        targetDropX,
        0.1
      );
    }

    // Subtle cassette elevation + spinning tape reels
    if (cassetteGroupRef.current) {
      const casTargetY = 0.23 + Math.max(0, p - 0.5) * 0.18;
      cassetteGroupRef.current.position.y = THREE.MathUtils.lerp(
        cassetteGroupRef.current.position.y,
        casTargetY,
        0.1
      );
    }
    if (reelLeftRef.current && reelRightRef.current) {
      reelLeftRef.current.rotation.y -= delta * 1.2;
      reelRightRef.current.rotation.y -= delta * 1.2;
    }
  });

  const isWalnut = plinthFinish === 'walnut';

  return (
    <group ref={rootRef} position={[0, -0.22, 0]}>
      {/* 4 Shock-Absorbing Rubber & Chrome Isolation Feet */}
      {[
        [-1.92, -0.21, -1.42],
        [1.92, -0.21, -1.42],
        [-1.92, -0.21, 1.42],
        [1.92, -0.21, 1.42],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.18, 0.08, 24]} />
            <meshStandardMaterial color="#18181B" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.03, 24]} />
            <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Beveled Main Plinth Chassis (Walnut Wood or Matte Stage Black) */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[4.45, 0.34, 3.45]} />
        <meshStandardMaterial
          color={isWalnut ? '#FFFFFF' : '#161514'}
          map={isWalnut ? woodTex.map : null}
          bumpMap={isWalnut ? woodTex.bumpMap : null}
          bumpScale={isWalnut ? 0.015 : 0}
          roughness={isWalnut ? 0.52 : 0.68}
          metalness={isWalnut ? 0.08 : 0.2}
        />
      </mesh>

      {/* Recessed Brushed Dark Anodized Aluminum Top Deck */}
      <mesh receiveShadow position={[0, 0.175, 0]}>
        <boxGeometry args={[4.18, 0.025, 3.18]} />
        <meshStandardMaterial color="#1C1C1E" roughness={0.36} metalness={0.78} />
      </mesh>

      {/* Metallic Strobe Platter */}
      <group ref={platterGroupRef} position={[-0.36, 0.21, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.42, 1.46, 0.065, 64]} />
          <meshStandardMaterial map={strobeTex} color="#D4D4D8" roughness={0.26} metalness={0.88} />
        </mesh>
        {/* Felt Slipmat */}
        <mesh position={[0, 0.035, 0]}>
          <cylinderGeometry args={[1.34, 1.34, 0.008, 64]} />
          <meshStandardMaterial color="#1F1D1B" roughness={0.92} />
        </mesh>
      </group>

      {/* 12-Inch Glossy Black Vinyl Record with Procedural Concentric Grooves */}
      <group ref={discGroupRef} position={[-0.36, 0.25, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[1.34, 1.34, 0.026, 72]} />
          <meshPhysicalMaterial
            color="#0B0B0C"
            bumpMap={grooveTex}
            bumpScale={0.018}
            roughnessMap={grooveTex}
            roughness={0.32}
            metalness={0.28}
            clearcoat={0.78}
            clearcoatRoughness={0.18}
          />
        </mesh>

        {/* Custom Printed Malgudi Red & Cream Center Label */}
        <mesh ref={labelRef} position={[0, 0.021, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 0.008, 48]} />
          <meshStandardMaterial map={labelTex} roughness={0.55} metalness={0.05} />
        </mesh>

        {/* Brushed Steel Center Spindle */}
        <mesh position={[0, 0.07, 0]}>
          <cylinderGeometry args={[0.036, 0.036, 0.14, 24]} />
          <meshStandardMaterial color="#E4E4E7" roughness={0.18} metalness={0.95} />
        </mesh>
      </group>

      {/* Articulated S-Shaped Brushed Chrome Tonearm Assembly */}
      <group position={[1.42, 0.2, -0.96]}>
        {/* Gimbal Pivot Base Collar */}
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.22, 0.25, 0.08, 32]} />
          <meshStandardMaterial color="#27272A" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[0, 0.11, 0]}>
          <cylinderGeometry args={[0.13, 0.14, 0.09, 24]} />
          <meshStandardMaterial color="#D4D4D8" roughness={0.2} metalness={0.92} />
        </mesh>

        {/* Cueing Lever */}
        <mesh position={[0.2, 0.09, 0.1]} rotation={[0, 0, -0.35]}>
          <cylinderGeometry args={[0.014, 0.014, 0.18, 12]} />
          <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Swinging & Dropping Arm Pivot */}
        <group ref={armAssemblyRef} position={[0, 0.17, 0]}>
          <group ref={armDropRef}>
            {/* S-Shaped Brushed Chrome Wand */}
            <mesh geometry={sArmGeometry} castShadow>
              <meshStandardMaterial color="#E4E4E7" roughness={0.18} metalness={0.95} />
            </mesh>

            {/* Rear Cylindrical Counterweight */}
            <mesh position={[0, 0, -0.24]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.14, 24]} />
              <meshStandardMaterial color="#A1A1AA" roughness={0.24} metalness={0.9} />
            </mesh>

            {/* Angled Headshell & Red-Tipped Stylus Cartridge */}
            <group position={[-0.58, -0.015, 1.42]} rotation={[0, -0.42, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.12, 0.045, 0.24]} />
                <meshStandardMaterial color="#18181B" roughness={0.35} metalness={0.8} />
              </mesh>
              <mesh position={[0, -0.032, 0.04]}>
                <boxGeometry args={[0.09, 0.045, 0.14]} />
                <meshStandardMaterial color="#D93829" roughness={0.38} metalness={0.25} />
              </mesh>
              {/* Tiny Needle Stylus Tip */}
              <mesh position={[0, -0.065, 0.09]} rotation={[Math.PI, 0, 0]}>
                <coneGeometry args={[0.012, 0.03, 12]} />
                <meshStandardMaterial color="#F4F4F5" metalness={0.95} roughness={0.1} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* Tactile Deck Controls: Knurled Knob, Glowing Power LED, 33/45 RPM Switch */}
      <group position={[-1.78, 0.19, 1.18]}>
        {/* Glowing Warm Tungsten Power LED */}
        <mesh position={[0, 0.015, -0.22]}>
          <sphereGeometry args={[0.032, 16, 16]} />
          <meshStandardMaterial
            color="#FFB800"
            emissive="#FFB800"
            emissiveIntensity={2.4}
          />
        </mesh>

        {/* 33 / 45 RPM Toggle Switch */}
        <mesh position={[0.24, 0.025, -0.22]} rotation={[rpm === 45 ? -0.35 : 0.35, 0, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.09, 12]} />
          <meshStandardMaterial color="#E4E4E7" metalness={0.95} roughness={0.18} />
        </mesh>
        <mesh position={[0.24, 0.005, -0.22]}>
          <cylinderGeometry args={[0.045, 0.045, 0.018, 16]} />
          <meshStandardMaterial color="#52525B" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Knurled Silver Pitch / Volume Rotary Knob */}
        <mesh position={[0.12, 0.05, 0.06]} castShadow>
          <cylinderGeometry args={[0.11, 0.12, 0.1, 32]} />
          <meshStandardMaterial color="#D4D4D8" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>

      {/* Realistic 90s Transparent-Shell Audio Cassette Prop */}
      <group ref={cassetteGroupRef} position={[1.48, 0.23, 0.96]} rotation={[0, -0.34, 0]}>
        {/* Smoked Translucent Polycarbonate Shell */}
        <mesh castShadow>
          <boxGeometry args={[0.96, 0.11, 0.6]} />
          <meshPhysicalMaterial
            color="#262523"
            transparent
            opacity={0.82}
            roughness={0.18}
            metalness={0.1}
            clearcoat={0.9}
          />
        </mesh>
        {/* Inner Magnetic Tape Dark Ribbon Core */}
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.74, 0.06, 0.32]} />
          <meshStandardMaterial color="#141312" roughness={0.7} />
        </mesh>
        {/* Warm Cream & Amber Top Label Strip */}
        <mesh position={[0, 0.058, -0.14]}>
          <boxGeometry args={[0.84, 0.008, 0.22]} />
          <meshStandardMaterial color="#E59A3C" roughness={0.5} />
        </mesh>
        {/* Visible White Magnetic Tape Spools */}
        <mesh ref={reelLeftRef} position={[-0.2, 0.058, 0.06]}>
          <cylinderGeometry args={[0.075, 0.075, 0.02, 18]} />
          <meshStandardMaterial color="#F2EFE9" roughness={0.4} />
        </mesh>
        <mesh ref={reelRightRef} position={[0.2, 0.058, 0.06]}>
          <cylinderGeometry args={[0.075, 0.075, 0.02, 18]} />
          <meshStandardMaterial color="#F2EFE9" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
};

interface TurntableCanvasProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  plinthFinish: 'walnut' | 'black';
  rpm: 33 | 45;
  activeTrack: TurntableTrack;
  isInView: boolean;
}

const TurntableCanvas: React.FC<TurntableCanvasProps> = ({
  scrollProgress,
  pointer,
  plinthFinish,
  rpm,
  activeTrack,
  isInView,
}) => {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      frameloop={isInView ? 'always' : 'demand'}
      camera={{ position: [0, 2.35, 4.75], fov: 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.45} />
      <spotLight
        position={[3.4, 6.2, 4.2]}
        angle={0.42}
        penumbra={0.65}
        intensity={2.6}
        color="#FFE4B8"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-3.6, 2.2, 2.4]} intensity={1.15} color="#D93829" />
      <directionalLight position={[0, 4, -4]} intensity={0.75} color="#E59A3C" />

      {/* Self-contained studio softbox reflections (zero external HDR network fetches) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={3}
            position={[0, 5, -9]}
            scale={[10, 5, 1]}
            color="#FFF4E0"
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[-6, 2, 2]}
            scale={[8, 4, 1]}
            color="#FFE1B0"
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            position={[6, 2, 2]}
            scale={[8, 4, 1]}
            color="#F2EFE9"
          />
        </group>
      </Environment>

      <TurntableAssembly
        scrollProgress={scrollProgress}
        pointer={pointer}
        plinthFinish={plinthFinish}
        rpm={rpm}
        activeTrack={activeTrack}
      />

      <ContactShadows position={[0, -0.45, 0]} opacity={0.5} scale={9.5} blur={2.3} />
    </Canvas>
  );
};

export default TurntableCanvas;
